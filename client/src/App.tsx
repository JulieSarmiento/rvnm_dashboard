import './App.css'
import PollingBridge from '@/features/polling/PollingBridge'
import Dashboard from '@/features/dashboard/dashboard'

function App() {

  return (
    <>
      <main className="min-h-screen grid place-items-center">
        <h1 className="text-3xl font-bold">Hello 👋 this is my Real-Time Metrics Dashboard</h1>
        <PollingBridge />
        <Dashboard />
      </main>
    </>
  )
}

export default App
