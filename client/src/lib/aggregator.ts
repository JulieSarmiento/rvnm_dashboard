import { CalculateBucketStart } from './timing'
import type { MetricUpdate, HistoryPoint } from '../types/types'

// Add updates into buckets (tokens + cost per bucket)
export function addUpdatesToBuckets(
  metrics: MetricUpdate[],
  bucketMs: number
): Map<number, { tokens: number; costUsd: number }> {
  const map = new Map<number, { tokens: number; costUsd: number }>()
  for (const metric of metrics) {
    const bucketStart = CalculateBucketStart(metric.at, bucketMs)
    const prev = map.get(bucketStart) ?? { tokens: 0, costUsd: 0 }
    prev.tokens += metric.tokens
    prev.costUsd += metric.costUsd
    map.set(bucketStart, prev)
  }
  return map
}

// Build a dense series aligned to known buckets (fill gaps with zeros)
export function buildSeries(
  buckets: number[],
  map: Map<number, { tokens: number; costUsd: number }>
): HistoryPoint[] {

  return buckets.map((bucketStart) => {
    const value = map.get(bucketStart)
    return { time: bucketStart, tokens: value?.tokens ?? 0, costUsd: value?.costUsd ?? 0 }
  })
}
