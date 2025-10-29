import { CalculateBucketStart, createBuckets } from '@/lib/timing'

test('CalculateBucketStart', () => {
  expect(CalculateBucketStart(10_999, 1000)).toBe(10_000)
})

test('createBuckets', () => {
  const buckets = createBuckets(0, 5000, 1000)
  expect(buckets).toEqual([0, 1000, 2000, 3000, 4000, 5000])
})
