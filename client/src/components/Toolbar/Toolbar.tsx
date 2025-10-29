import { usePollingStore } from "@/store/PollingStore";
import TimeTabs from "@/components/TimeTabs/TimeTabs";
import { useMemo } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function Toolbar() {
    const polling = usePollingStore((state) => state.polling),
        setIntervalMs = usePollingStore((state) => state.setIntervalMs),
        requestPause = usePollingStore((state) => state.requestPause),
        requestResume = usePollingStore((state) => state.requestResume),
        clearUpdates = usePollingStore((state) => state.clearUpdates);

    const isPaused = polling.pauseRequested || polling.status === 'paused';
    const statusTag = useMemo(() => {
        if (polling.status === "retrying") return <Badge variant="outline">Retrying</Badge>
        if (polling.status === "error") return <Badge variant="destructive">Error</Badge>
        if (isPaused) return <Badge>Paused</Badge>

        return <Badge>Running</Badge>       
    }, [polling.status, isPaused]);

    return (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border p-3">
            <div className="flex items-center gap-2">
                <label className="text-sm">Interval:</label>
                <select
                    className="border rounded px-2 py-1"
                    value={polling.intervalMs}
                    onChange={(e) => setIntervalMs(Number(e.target.value))}
                    >
                    <option value={1000}>1s</option>
                    <option value={2000}>2s</option>
                    <option value={5000}>5s</option>
                    <option value={10000}>10s</option>
                </select>
                <div className="flex items-center mx-6">
                    <label className="text-sm mr-4">Time Window:</label>
                    <TimeTabs />
                </div>

                <div className="flex items-center gap-2">
                    {!isPaused ? (
                    <Button variant="outline" onClick={requestPause}>Pause</Button>
                    ) : (
                    <Button onClick={requestResume}>Resume</Button>

                    )}
                    <Button variant="outline" onClick={clearUpdates}>Reset (client)</Button>
                </div>
                <div className="ml-auto">{statusTag}</div>
                    {polling.error && 
                        <div className="text-xs text-red-600">Error: {polling.error}</div>
                    }
            </div>
        </div>
    )

}