import type { MetricUpdate } from "@/types/types"

// polling status for the  UI
export type PollingStatus = "idle" | "running" | "paused" | "error" | "retrying"

export interface UsePollingOptions {
  intervalMs?: number
  autoStart?: boolean
  updatesLimit?: number
  pauseWhenHidden?: boolean
  onBatch?: (updates: MetricUpdate[]) => void
}

export interface UsePollingApi {
  status: PollingStatus
  intervalMs: number
  setIntervalMs: (ms: number) => void
  data: MetricUpdate[]
  error: string | null
  pause: () => void
  resume: () => void
  reset: () => void
}


type PollingState = {
  status: PollingStatus
  intervalMs: number
  error: string | null
  pauseRequested: boolean
}

export type PollingStoreState = {
  polling: PollingState
  updatesLimit: number
  updates: MetricUpdate[]
  timeWindow: number
}

export type PollingActions = {
  setIntervalMs: (ms: number) => void
  requestPause: () => void
  requestResume: () => void
  setStatus: (s: PollingStatus) => void
  setError: (e: string | null) => void
  // updating data
  appendUpdates: (batch: MetricUpdate[]) => void
  clearUpdates: () => void
  setUpdatesLimit: (n: number) => void
  setTimeWindow: (ms: number) => void
}