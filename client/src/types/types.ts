export type Model = "gpt-4o" | "gpt-4.1" | "gpt-3.5" | string
export type Customer = string

export interface MetricUpdate {
    at: number
    model: Model
    customer: Customer
    tokens: number
    costUsd: number
}

// for charts
export interface HistoryPoint {
    time: number
    tokens: number
    costUsd: number
}

export interface CostByModel {
    model: Model
    costUsd: number
}

export interface TopCustomer {
    customer: Customer
    costUsd: number
    tokens: number
}

export interface TimeFrame {
    from: number
    to: number
    bucket: number
}

// API response
export interface HistoryResponse {
    timeFrame: TimeFrame
    points: HistoryPoint[]
}

export interface IncrementalResponse {
    since: number
    updates: MetricUpdate[]
}