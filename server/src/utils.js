/**
 * Get the current time in milliseconds
 */
export const getCurrentTime = () => Date.now()

/**
 * Calculates the start point of a bucket for a given timestamp
 * @param {*} ts 
 * @param {*} bucketMs 
 */
export const calculateBucketStart = (ts, bucketMs) =>
    Math.floor(ts / bucketMs) * bucketMs

/**
 * Creates an array of buckets for a given time range
 * @param {*} from 
 * @param {*} to 
 * @param {*} bucketMs 
 * @returns {number[]} An array of bucket start points
 */
export const createBuckets= (from, to, bucketMs) => {
    const buckets = []

    for(let ts = calculateBucketStart(from, bucketMs); ts <= to; ts += bucketMs) {
        buckets.push(ts)
    }

    return buckets
}