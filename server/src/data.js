import { getCurrentTime, createBuckets, calculateBucketStart } from "./utils.js"

// to create random customers
const names = [ "John", "Jane", "Bob", "Alice", "Tom", "Sara", "Mike"];
const lastNames = ["Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson"]

// fake info for "model pricing"
const MODEL_PRICES = {
    "gpt-4o": 0.0006,
    "gpt-4.1": 0.0004,
    "gpt-3.5": 0.0002,
};

// extract model names from keys
const MODELS = Object.keys(MODEL_PRICES);
// creating 20 random customers
const CUSTOMERS = Array.from({length: 20}, () => {
  const first = names[Math.floor(Math.random() * names.length)];
  const last  = lastNames[Math.floor(Math.random() * lastNames.length)];
  
  return `${first} ${last}`;
});

// Max range for updates, it starts empty
const UPDATES = [];
const MAX_UPDATES = 50_000;

/**
 * it creates data for the last 30 minutes and starts polling
 */
export function createDataFeed() {
    const end = getCurrentTime();
    const start = end - 30 * 60 * 1000;
    //creating initial data
    for (let e = start; e <= end; e += 1000) {
        pushEntry(e)
    } 
    setInterval(() => {
        pushEntry(getCurrentTime())
    }, 1000);

}

/**
 * It creates one data entry with random values based on
 * variables above
 * @param {*} at timestamp in ms
 */
function pushEntry(at) {
  const imp = 1 + Math.floor(Math.random() * 3);
  for(let i = 0; i < imp; i++) {
    const model = MODELS[Math.floor(Math.random() * MODELS.length)];
    const customer = CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)];
    const tokens = 10 + Math.floor(Math.random() * 200);
    const costUsd = MODEL_PRICES[model] * tokens;
    const update = {
      at,
      model,
      customer,
      tokens,
      costUsd,
    };

    UPDATES.push(update);
  }
  // remove the first entry to keep size constant
  if (UPDATES.length > MAX_UPDATES) {
    UPDATES.splice(0, UPDATES.length - MAX_UPDATES);
  }
}

/**
 * Get updates from a timestamp
 * @param {*} since 
 * @returns 
 */
export function getUpdatesInTimeFrame(start) {
  const ms = Number.isFinite(start) ? start : 0;
  return UPDATES.filter(update => update.at > ms);
}

/**
 * Get history from a timestamp range
 * @param {*} from 
 * @param {*} to 
 * @param {*} bucketMs 
 * @returns 
 */
export function getHistory(from, to, bucket) {
  const fromNumber = Number.isFinite(from) ? from : getCurrentTime() - 5 * 60 * 1000;
  const toNumber = Number.isFinite(to) ? to : getCurrentTime();
  const bucketNumber = bucket > 0 ? bucket : 1000;

  // add updates to buckets
  const map = new Map(); 
  for (const update of UPDATES) {
    if (update.at < fromNumber || update.at > toNumber) continue;
    const bucketStart = calculateBucketStart(update.at, bucketNumber);
    const prev = map.get(bucketStart) ?? { tokens: 0, costUsd: 0 }; // if data non existant, create it
    prev.tokens += update.tokens;
    prev.costUsd += update.costUsd;
    map.set(bucketStart, prev);
  }

  // to dense series
  const buckets = createBuckets(fromNumber, toNumber, bucketNumber);
  const points = buckets.map((bucketStart) => {
    const val = map.get(bucketStart);
    return { time: bucketStart, tokens: val?.tokens ?? 0, costUsd: +(val?.costUsd ?? 0).toFixed(6) };
  });

  return { from: fromNumber, to: toNumber, bucket: bucketNumber, points };
}