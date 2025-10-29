export const addReducer = <T>(arr: T[], sel: (item: T) => number) => {
    return arr.reduce((acc, item) => acc + sel(item), 0)
}

// exponential backoff with jitter
export const expBackoffMs = (attempt: number, base = 1000, max = 15_000, jitter = true) => {
  // attempt: 0,1,2...
  const pow = Math.min(max, base * Math.pow(2, attempt))
  if (!jitter) return pow
  const rand = 0.5 + Math.random() * 0.5 // 0.5x..1x
  return Math.floor(Math.min(max, pow * rand))
}