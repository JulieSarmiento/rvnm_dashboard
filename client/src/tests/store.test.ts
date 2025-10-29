import { beforeEach, expect, test } from 'vitest'
import { usePollingStore } from '@/store/PollingStore'
import type { MetricUpdate } from '@/types/types'

beforeEach(() => {
  // reset to a clean store between tests
  usePollingStore.setState({ polling: { status: 'idle', intervalMs: 2000, error: null, pauseRequested: false }, updatesLimit: 4, updates: [] })
})

test('appendUpdates trims to bufferLimit', () => {
  const mk = (at: number): MetricUpdate => ({ at, model: 'm', customer: 'c', tokens: 1, costUsd: 0.01 })
  usePollingStore.getState().appendUpdates([mk(1), mk(2), mk(3)])
  usePollingStore.getState().appendUpdates([mk(4), mk(5)])

  const xs = usePollingStore.getState().updates
  expect(xs.map(x => x.at)).toEqual([2,3,4,5]) // oldest trimmed
})

test('pause/resume commands flip flag only', () => {
  const s1 = usePollingStore.getState().polling.pauseRequested
  usePollingStore.getState().requestPause()
  const s2 = usePollingStore.getState().polling.pauseRequested
  usePollingStore.getState().requestResume()
  const s3 = usePollingStore.getState().polling.pauseRequested
  expect([s1, s2, s3]).toEqual([false, true, false])
})
