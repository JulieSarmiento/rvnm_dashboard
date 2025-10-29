import express from 'express';
import { createDataFeed, getUpdatesInTimeFrame, getHistory } from './data.js';

const app = express();
const PORT = process.env.PORT || 5000;

/** Health endpoint to check if the server is running,
 * useful for CI, cloud providers, etc
 * @returns {Object} { ok: true, at: number }
 */
app.get('/api/health', (request, response) => {
  response.set('Cache-Control', 'no-cache');
  response.json({ ok: true, at: Date.now() });
});

/**
 * Get updates since a timestamp
 * eg: /api/metrics?since=<ms>
 * @param {number} since
 * @returns {Object} { since: number, updates: MetricUpdate[] }
 */
app.get('/api/metrics', (request, response) => {
  const since = Number(request.query.since);
  const updates = getUpdatesInTimeFrame(Number.isNaN(since) ? 0 : since);
  response.set('Cache-Control', 'no-cache');
  response.json({ since: Number.isNaN(since) ? 0 : since, updates });
});

/**
 * Get history from a timestamp range
 * eg: /api/metrics/history?from=&to=&bucketMs=
 * @param {number} from 
 * @param {number} to
 * @param {number} bucketMs
 * @returns {Object} { from: number, to: number, bucketMs: number, points: HistoryPoint[] }
 */
app.get('/api/metrics/history', (request, response) => {
  const from = Number(request.query.from);
  const to = Number(request.query.to);
  const bucket = Number(request.query.bucket);
  const data = getHistory(from, to, bucket);
  response.set('Cache-Control', 'no-cache');
  response.json(data);
});

// start feed + server
createDataFeed();
app.listen(PORT, () => {
  console.log(`API on http://localhost:${PORT}`);
});
