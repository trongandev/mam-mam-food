export interface FoodItem {
    id: string
    name: string
}

export interface SampleFoodItem {
    id: string
    name: string
    img: string
}

export const AppState = {
    IDLE: "IDLE",
    ANALYZING: "ANALYZING",
    READY: "READY",
    SPINNING: "SPINNING",
    RESULT: "RESULT",
    ERROR: "ERROR",
} as const

export type AppState = (typeof AppState)[keyof typeof AppState]
