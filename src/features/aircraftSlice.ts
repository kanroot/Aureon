import { createSlice } from '@reduxjs/toolkit'

export interface Aircraft {
  id: string
  icao24: string
  callsign?: string
  heading?: number
  altitude?: number
  speed?: number
  coordinates: [number, number]
  onGround: boolean
  timestamp: number
  lastUpdate: number
}

export interface AircraftState {
  entities: Record<string, Aircraft>
  loaded: boolean
  loading: boolean
  error: string | null
  lastUpdate: number | null
}

const initialState: AircraftState = {
  entities: {},
  loaded: false,
  loading: false,
  error: null,
  lastUpdate: null,
}

export const aircraftSlice = createSlice({
  name: 'aircraft',
  initialState,
  reducers: {
    aircraftLoaded: (state, action) => {
      state.loading = false
      state.loaded = true
      state.error = null

      const now = Date.now()
      ;(action as any).payload.forEach((aircraft: Aircraft) => {
        state.entities[aircraft.id] = {
          ...aircraft,
          timestamp: now,
          lastUpdate: now,
        }
      })
      state.lastUpdate = now
    },
    aircraftLoading: (state) => {
      state.loading = true
      state.error = null
    },
    aircraftError: (state, action) => {
      state.loading = false
      state.error = (action as any).payload
      state.loaded = false
    },
    clearAircraft: (state) => {
      state.entities = {}
      state.loaded = false
      state.lastUpdate = null
    },
    setLastUpdate: (state, action) => {
      state.lastUpdate = (action as any).payload
    },
  },
})

export const { aircraftLoaded, aircraftLoading, aircraftError, clearAircraft, setLastUpdate } = aircraftSlice.actions

export default aircraftSlice.reducer