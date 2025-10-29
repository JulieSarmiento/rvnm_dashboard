export const DEFAULT_POLL_TIME = 2000

// window presets (ms)
export const MS = {
  s: (n: number) => n * 1000,
  m: (n: number) => n * 60 * 1000,
  h: (n: number) => n * 60 * 60 * 1000,
}

export const WINDOW_PRESETS = {
  '5m': { spanMs: MS.m(5), bucketMs: MS.s(5) },
  '15m': { spanMs: MS.m(15), bucketMs: MS.s(10) },
  '1h': { spanMs: MS.h(1), bucketMs: MS.m(1) },
  '24h': { spanMs: MS.h(24), bucketMs: MS.m(5) },
} as const

export const KNOWN_MODELS = ['gpt-4o', 'gpt-4.1', 'gpt-3.5'] as const
