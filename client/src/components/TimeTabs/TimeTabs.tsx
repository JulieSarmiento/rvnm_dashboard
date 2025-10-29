import { usePollingStore } from '@/store/PollingStore'
import { Button } from '@/components/ui/button'

const TIME_OPTIONS = [
  { label: '5m',  timeValue: 5 * 60_000 },
  { label: '15m', timeValue: 15 * 60_000 },
  { label: '1h',  timeValue: 60 * 60_000 },
  { label: '24h', timeValue: 24 * 60 * 60_000 },
]

export default function WindowPresets() {
  const activeTimeWindow = usePollingStore(state => state.timeWindow)
  const setTimeWindow = usePollingStore(state => state.setUpdatesLimit)

  return (
    <div className="flex items-center gap-2" role="group" aria-label="Time window">
      {TIME_OPTIONS.map(option => {
        const isActive = option.timeValue === activeTimeWindow
        return (
           <Button 
            key={option.label}
            variant={isActive ? 'default' : 'outline'}
            onClick={() => setTimeWindow(option.timeValue)}
            >
                {option.label}
            </Button>
        )
      })}
    </div>
  )
}
