// src/features/dashboard/selectors.ts
// Pure helpers to derive chart/table data from the updates buffer.
// Keep components dumb: they call these inside useMemo.

// Types
import type {
  MetricUpdate,
  HistoryPoint,
  TimeFrame,
  Model,
  Customer,
} from '@/types/types'
import { createBuckets } from '@/lib/timing'
import { addUpdatesToBuckets, buildSeries } from '@/lib/aggregator'
import { addReducer } from '@/lib/mathHelpers'

const clamp = (num: number, min: number, max: number) => Math.min(max, Math.max(min, num))

/** Non-mutating sort by key (desc). */
const sortByDesc = <T,>(xs: T[], key: (x: T) => number) =>
  [...xs].sort((a, b) => key(b) - key(a))


/** 
 * Filter updates to a time window [from, to]. 
 * 
 * @param updates 
 * @param window 
 * @returns array of MetricUpdate
 */
export function filterVisibleData(
  updates: MetricUpdate[], 
  window: Pick<TimeFrame, 'from' | 'to'>
): MetricUpdate[] {
  const { from, to } = window
  if (!updates.length) return [] as MetricUpdate[]

  return updates.filter((update) => update.at >= from && update.at <= to)
}

/**
 * Build a dense time series for charts.
 * Fills gaps with zeros so axes don't jump.
 * 
 * @param updates 
 * @param window 
 * @returns array of HistoryPoint
 */
export function buildBucketSeries(
  updates: MetricUpdate[],
  window: Pick<TimeFrame, 'from' | 'to' | 'bucket'>
): HistoryPoint[] {
  const { from, to, bucket } = window
  if (!bucket || bucket <= 0) throw new Error('bucket must be > 0')

  const inWindow = filterVisibleData(updates, { from, to }),
    map = addUpdatesToBuckets(inWindow, bucket),
    buckets = createBuckets(from, to, bucket)

  return buildSeries(buckets, map)
}

/**
 * Live spend rate in $/hour over a recent timeframe
 * We use the cost already calculated per update
 * 
 * @param updates 
 * @param spanTime 
 * @returns number
 */
export function calculateRatePerHour(updates: MetricUpdate[], spanTime: number): number {
  const safeSpan = clamp(spanTime, 1, Number.MAX_SAFE_INTEGER)
  const totalCost = addReducer(updates, (update) => update.costUsd)

  return (totalCost * 3_600_000) / safeSpan
}

/** 
 * Add cost by model.
 *  
 * @param updates 
 * @returns array of { model, costUsd }
 */
export function calculateCostByModel(updates: MetricUpdate[]) {
  const byModel = new Map<Model, number>()
  for (const update of updates) {
    byModel.set(update.model, (byModel.get(update.model) ?? 0) + update.costUsd)
  }
  const modelArr = Array.from(byModel.entries()).map(([model, costUsd]) => ({
    model,
    costUsd,
  }))

  return sortByDesc(modelArr, (model) => model.costUsd)
}

/** 
 * Top 5 customers by cost (also return tokens), sorted desc by cost. 
 * 
 * @param updates 
 * @param cusNumber 
 * @returns array of { customer, costUsd, tokens }
 * */
export function getTopCustomers(updates: MetricUpdate[], cusNumber = 5) {
  const byCustomer = new Map<Customer, { costUsd: number; tokens: number }>()
  for (const update of updates) {
    const prev = byCustomer.get(update.customer) ?? { costUsd: 0, tokens: 0 }
    prev.costUsd += update.costUsd
    prev.tokens += update.tokens
    byCustomer.set(update.customer, prev)
  }

  const customerArr = Array.from(byCustomer.entries()).map(([customer, val]) => ({
    customer,
    costUsd: val.costUsd,
    tokens: val.tokens,
  }))

  return sortByDesc(customerArr, (customer) => customer.costUsd).slice(0, cusNumber)
}


/** 
 * get last time window, based on the current time.
 * 
 * @param currentTime 
 * @param spanMs 
 * @param bucket 
 * @returns TimeFrame
 * */
export function getLastTimeWindow(currentTime: number, spanMs: number, bucket: number): TimeFrame {
  const to = currentTime
  const from = to - spanMs
  return { from, to, bucket }
}

export const totals = {
  costUsd(updates: MetricUpdate[]) {
    return addReducer(updates, (update) => update.costUsd)
  },
  tokens(updates: MetricUpdate[]) {
    return addReducer(updates, (update) => update.tokens)
  },
}
