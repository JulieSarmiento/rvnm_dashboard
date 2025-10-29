import { create } from 'zustand'
import * as PollingTypes from '@/types/pollingTypes'

export const usePollingStore = create<PollingTypes.PollingStoreState & PollingTypes.PollingActions>((set, _get) => ({
  polling: { status: 'idle', intervalMs: 2000, error: null, pauseRequested: false },
  updatesLimit: 4000,
  updates: [],
  timeWindow: 5 * 60 * 1000,

  setIntervalMs: (timeInterval) =>
    set((state) => ({ polling: { ...state.polling, intervalMs: timeInterval } })),

  requestPause: () =>
    set((state) => ({ polling: { ...state.polling, pauseRequested: true } })),

  requestResume: () =>
    set((state) => ({ polling: { ...state.polling, pauseRequested: false } })),

  setStatus: (status) =>
    set((state) => ({ polling: { ...state.polling, status } })),

  setError: (error) =>
    set((state) => ({ polling: { ...state.polling, error } })),

  /** 
   * Adds new entry to updates array
   * @param batch 
   */
  appendUpdates: (batch) =>
    set((state) => {
      if (!batch?.length) return {}

      const merged = state.updates.concat(batch)
      const overflow = Math.max(0, merged.length - state.updatesLimit)

      return { updates: overflow ? merged.slice(overflow) : merged }
    }),

  clearUpdates: () => set({ updates: [] }),

  setUpdatesLimit: (num: number) =>
    set((state) => {
      const limit = Math.max(0, num | 0)

      // if we have more than the limit says, cut the oldest updates
      if (state.updates.length > limit) {
        return { updatesLimit: limit, updates: state.updates.slice(-limit) }
      }

      return { updatesLimit: limit }
    }),

  setTimeWindow: (ms) => set({ timeWindow: Math.max(1_000, ms | 0) })
}))
