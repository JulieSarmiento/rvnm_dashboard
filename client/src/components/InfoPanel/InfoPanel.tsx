import { useMemo } from 'react'
import { usePollingStore } from '@/store/PollingStore'
import {
  getLastTimeWindow,
  filterVisibleData,
  calculateRatePerHour,
  calculateCostByModel,
  totals
} from '@/features/dashboard/selectors'
import { formatCurrency, formatNumber } from '@/lib/utils'

export default function InfoPanel() {
  // read from our shared store
  const { status, intervalMs, error } = usePollingStore(state => state.polling)
  const updates = usePollingStore(state => state.updates)

  // 5-minute rolling window, 5s buckets (same defaults we'll use later)
  const spanMs = usePollingStore(state => state.timeWindow)
  const currentTime = Date.now()
  const window = getLastTimeWindow(currentTime, spanMs, 5000)
  const inWindow = useMemo(() => filterVisibleData(updates, window), [updates, window.from, window.to])

  const tokenTotal = useMemo(() => totals.tokens(inWindow), [inWindow])
  const costTotal  = useMemo(() => totals.costUsd(inWindow), [inWindow])
  const perHour    = useMemo(() => calculateRatePerHour(inWindow, spanMs), [inWindow])

  const byModelTop3 = useMemo(() => calculateCostByModel(inWindow).slice(0, 3), [inWindow])

  return (
    <div className="max-w-xl w-full rounded-xl border p-4 space-y-3">
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="px-2 py-0.5 rounded bg-gray-100">Status: <b>{status}</b></span>
        <span className="px-2 py-0.5 rounded bg-gray-100">Interval: <b>{intervalMs} ms</b></span>
        {error && <span className="px-2 py-0.5 rounded bg-red-100 text-red-700">Error: {error}</span>}
      </div>

      <div className="grid grid-cols-3 gap-3 text-center">
        <Kpi label="Tokens (5m)" value={formatNumber(tokenTotal)} />
        <Kpi label="Cost (5m)"   value={formatCurrency(costTotal)} />
        <Kpi label="$ / hour"    value={formatCurrency(perHour)} />
      </div>

      <div>
        <h3 className="text-sm font-medium mb-2">Top models (5m)</h3>
        <ul className="text-sm space-y-1">
          {byModelTop3.map(row => (
            <li key={row.model} className="flex justify-between">
              <span className="font-mono">{row.model}</span>
              <span>{formatCurrency(row.costUsd)}</span>
            </li>
          ))}
          {byModelTop3.length === 0 && <li className="text-gray-500">Ops! No data yet…</li>}
        </ul>
      </div>
    </div>
  )
}

function Kpi({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border p-3">
      <div className="text-xs text-gray-500">{label}</div>
      <div className="text-xl font-semibold">{value}</div>
    </div>
  )
}
