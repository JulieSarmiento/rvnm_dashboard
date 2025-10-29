import { useMemo } from 'react'
import { usePollingStore } from '@/store/PollingStore'
import { getTopCustomers, getLastTimeWindow, filterVisibleData } from '@/features/dashboard/selectors'
import { formatNumber, formatCurrency } from '@/lib/utils'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"


export default function TopCustomers({ spanMs = 5 * 60_000, limit = 5 }: { spanMs?: number; limit?: number }) {
  const updates = usePollingStore((s) => s.updates)

  const currentTime = Date.now()
  const window = { ...getLastTimeWindow(currentTime, spanMs, 5000) }

  const tableRows = useMemo(() => {
    return getTopCustomers(filterVisibleData(updates, window), limit)
  }, [updates, window.from, window.to])

  return (
    <div className="rounded-xl border overflow-hidden">
      <div className="px-4 py-2 border-b text-sm font-medium">Top customers (last 5m)</div>
        <Table>
        <TableHeader>
            <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Tokens</TableHead>
                <TableHead>Cost (USD)</TableHead>
            </TableRow>
        </TableHeader>
        <TableBody>
            {tableRows.length === 0 ? (
                <TableRow>
                    <TableCell colSpan={3}>
                        No data yet…
                    </TableCell>
                </TableRow>
            ) : (
                tableRows.map((row,index) => (
                    <TableRow key={index}>
                        <TableCell>{row.customer}</TableCell>
                        <TableCell>{formatNumber(row.tokens)}</TableCell>
                        <TableCell>{formatCurrency(row.costUsd)}</TableCell>
                    </TableRow>
                ))
            )}
        </TableBody>
        </Table>
    </div>
  )
}
