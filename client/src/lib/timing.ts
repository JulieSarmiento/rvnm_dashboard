export const currentTimeMs = () => Date.now()

export const CalculateBucketStart = (ts: number, bucketMs: number) =>
    Math.floor(ts / bucketMs) * bucketMs

export const createTimeFrame = (sectionMs: number, bucketMs: number, end: number) => {
    const endTime = end || currentTimeMs()
    const startTime = endTime - sectionMs

return { startTime, endTime, bucketMs }

}

export const createBuckets= (from: number, to: number, bucketMs: number) => {
    const buckets: number[] = []

    for(let ts = CalculateBucketStart(from, bucketMs); ts <= to; ts += bucketMs) {
        buckets.push(ts)
    }

    return buckets
}