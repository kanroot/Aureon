import { createSlice } from '@reduxjs/toolkit'

export interface Flight {
  id: string
  callsign?: string
  flightNumber?: string
  origin?: string
  destination?: string
  airline?: string
  aircraftType?: string
  status?: 'en-route' | 'landing' | 'departed' | 'arrived' | 'delayed' | 'cancelled' | 'unknown'
  altitude?: number
  speed?: number
  heading?: number
  estimatedTime?: string
  actualTime?: string
  timestamp: number
  lastUpdate?: number
}

export interface FlightsState {
  entities: Record<string, Flight>
  loaded: boolean
  loading: boolean
  error: string | null
  lastUpdate: number | null
}

const initialState: FlightsState = {
  entities: {},
  loaded: false,
  loading: false,
  error: null,
  lastUpdate: null,
}

export const flightsSlice = createSlice({
  name: 'flights',
  initialState,
  reducers: {
    flightsLoaded: (state, action) => {
      state.loading = false
      state.loaded = true
      state.error = null

      const now = Date.now()
      ;(action as any).payload.forEach((flight: Flight) => {
        state.entities[flight.id] = {
          ...flight,
          timestamp: now,
          lastUpdate: now,
        }
      })
      state.lastUpdate = now
    },
    flightsLoading: (state) => {
      state.loading = true
      state.error = null
    },
    flightsError: (state, action) => {
      state.loading = false
      state.error = (action as any).payload
      state.loaded = false
    },
    clearFlights: (state) => {
      state.entities = {}
      state.loaded = false
      state.lastUpdate = null
    },
    setLastUpdate: (state, action) => {
      state.lastUpdate = (action as any).payload
    },
  },
})

export const { flightsLoaded, flightsLoading, flightsError, clearFlights, setLastUpdate } = flightsSlice.actions

export default flightsSlice.reducer