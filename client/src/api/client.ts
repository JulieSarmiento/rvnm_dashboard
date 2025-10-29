import type { IncrementalResponse, HistoryResponse } from "@/types/types"

/**
 * Base function to fetch data dinamically
 * @param req 
 * @param init 
 * @returns data
 */
const json = async <T>(url: RequestInfo, init?: RequestInit): Promise<T> => {
  const response = await fetch(url, {cache: "no-store", ...init})

  if(!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`)
  }
  
  return response.json() as Promise<T>
}

export const getMetrics = (since: number) => 
    json<IncrementalResponse>(`/api/metrics?since=${since}`)

export const getHistory = (from: number, to: number, bucketMs: number) => 
    json<HistoryResponse>(`/api/metrics/history?from=${from}&to=${to}&bucketMs=${bucketMs}`)
