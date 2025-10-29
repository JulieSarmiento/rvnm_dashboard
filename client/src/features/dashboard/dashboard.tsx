import Toolbar from '@/components/Toolbar/Toolbar'
import InfoPanel from '@/components/InfoPanel/InfoPanel'
import TopCustomers from '@/components/TopCustomers/TopCustomers'
import CostChart from '@/components/CostChart/CostChart'

export default function Dashboard() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-4">
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Usage Dashboard</h1>
      </header>

      <Toolbar />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <CostChart/>
        <InfoPanel />
        <TopCustomers />
      </div>
    </div>
  )
}
