import { addUpdatesToBuckets, buildSeries } from '@/lib/aggregator'
import type { MetricUpdate } from '@/types/types'

test('fold + toHistorySeries aggregates correctly', () => {
  const updates: MetricUpdate[] = [
    { at: 1000, model: 'gpt-4o', customer: 'c1', tokens: 10, costUsd: 0.01 },
    { at: 1500, model: 'gpt-4o', customer: 'c1', tokens: 5,  costUsd: 0.005 },
    { at: 2600, model: 'gpt-3.5', customer: 'c2', tokens: 20, costUsd: 0.004 },
  ]
  const map = addUpdatesToBuckets(updates, 1000)
  const series = buildSeries([1000, 2000, 3000], map)
  expect(series).toEqual([
    { time: 1000, tokens: 15, costUsd: 0.015 },
    { time: 2000, tokens: 20, costUsd: 0.004 },
    { time: 3000, tokens: 0,  costUsd: 0   },
  ])
})
