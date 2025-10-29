import { useEffect, useRef } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getMetrics } from '@/api/client'
import { usePollingStore } from '@/store/PollingStore'

/**
 * - uses refetchInterval from the store 
 * - pauses/resumes via 'enabled'
 * - on success, appends updates to the store and advances 'since'
 * - maps query state to store status/error
 */
export default function PollingBridge() {
  const intervalMs = usePollingStore(state => state.polling.intervalMs),
    pauseCmd = usePollingStore(state => state.polling.pauseRequested),
    appendUpdates = usePollingStore(state => state.appendUpdates),
    setStatus = usePollingStore(state => state.setStatus),
    setError = usePollingStore(state => state.setError)

  const sinceRef = useRef<number>(0)

  const query = useQuery({
    queryKey: ['single-metrics'],
    queryFn: () => getMetrics(sinceRef.current),
    refetchInterval: pauseCmd ? false : intervalMs,
    enabled: !pauseCmd,
  })

  // runs when updates data
  useEffect(() => {
    const updates = query.data?.updates ?? []

    if (!updates.length) return

    appendUpdates(updates)
    sinceRef.current = Math.max(sinceRef.current, updates[updates.length - 1].at)
  }, [query.data, appendUpdates])

  useEffect(() => {
    if (pauseCmd) {
      setStatus('paused')
      setError(null)

      return
    }
  
    if (query.isFetching) {
      // If there was an error and we're fetching again, think "retrying"
      setStatus(query.isError ? 'retrying' : 'running')
      setError(query.isError ? (query.error as Error).message : null)

      return
    }
  
    if (query.isError) {
      setStatus('error')
      setError((query.error as Error).message)

      return
    }
    
    setStatus('running')
    setError(null)
  }, [pauseCmd, query.isFetching, query.isError, query.error, setStatus, setError])

  return null
}
