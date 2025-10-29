import { useMemo } from 'react'
import { usePollingStore } from '@/store/PollingStore'
import { getLastTimeWindow, filterVisibleData, calculateCostByModel } from '@/features/dashboard/selectors'
import { formatCurrency } from '@/lib/utils'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts'

// leaving this small type here cause it belongs to this component and is not used elsewhere
type Row = { model: string; costUsd: number }

export default function CostByModelChart() {
  const updates = usePollingStore((state) => state.updates)
  const spanMs  = usePollingStore((state) => state.timeWindow)

  const currentTime = Date.now()
  const window = getLastTimeWindow(currentTime, spanMs, /*bucket*/ 5000)

  const data: Row[] = useMemo(() => {
    const slice = filterVisibleData(updates, window)
    return calculateCostByModel(slice)
  }, [updates, window.from, window.to])

  return (
    <div className="rounded-xl border p-4">
      <div className="text-sm font-medium mb-2">Cost by model ({labelFromMs(spanMs)})</div>

      {data.length === 0 ? (
        <div className="text-sm text-gray-500">No data yet…</div>
      ) : (
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} className='m8'>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="model"
                tick={{ fontSize: 12 }}
                interval={0}
                angle={0}
                height={30}
              />
              <YAxis
                tick={{ fontSize: 12 }}
                tickFormatter={(v) => yTick(v)}
                width={60}
              />
              <Tooltip content={<CurrencyTooltip />} />
              <Bar dataKey="costUsd" fill="currentColor" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}

function yTick(val: number) {
  // Compact axis ticks: 1200 -> 1.2k, 1_200_000 -> 1.2M
  if (val >= 1_000_000) return `${(val / 1_000_000).toFixed(1)}M`
  if (val >= 1_000) return `${(val / 1_000).toFixed(1)}k`
  return val.toString()
}

function CurrencyTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  const cost = payload[0].value as number
  return (
    <div className="rounded border bg-white px-2 py-1 text-sm shadow">
      <div className="font-mono">{label}</div>
      <div>{formatCurrency(cost)}</div>
    </div>
  )
}

/**
 * Formats milliseconds into hrs ans mnts,.
 * @param ms The time span in milliseconds.
 * @returns A string representing the time span in minutes, hours, or days.
 */
function labelFromMs(ms: number): string {
  const m = Math.round(ms / 60000)

  if (m < 60) return `${m}m`
  const h = Math.round(m / 60)
  if (h < 24) return `${h}h`
  const d = Math.round(h / 24)

  return `${d}d`
}
