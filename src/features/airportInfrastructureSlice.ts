import { createSlice } from '@reduxjs/toolkit'

export interface Runway {
  id: string
  name: string
  coordinates: [number, number][]
  length?: number
  width?: number
  surface?: string
  lighted?: boolean
}

export interface Taxiway {
  id: string
  name: string
  coordinates: [number, number][]
  surface?: string
}

export interface Apron {
  id: string
  name: string
  coordinates: [number, number][]
  stands?: number
}

export interface AirportInfrastructureState {
  runways: Runway[]
  taxiways: Taxiway[]
  aprons: Apron[]
  loaded: boolean
  error: string | null
}

const initialState: AirportInfrastructureState = {
  runways: [],
  taxiways: [],
  aprons: [],
  loaded: false,
  error: null,
}

export const airportInfrastructureSlice = createSlice({
  name: 'airportInfrastructure',
  initialState,
  reducers: {
    infrastructureLoaded: (state, action) => {
      state.runways = (action as any).payload.runways
      state.taxiways = (action as any).payload.taxiways
      state.aprons = (action as any).payload.aprons
      state.loaded = true
      state.error = null
    },
    infrastructureError: (state, action) => {
      state.error = (action as any).payload
      state.loaded = false
    },
    clearInfrastructure: (state) => {
      state.runways = []
      state.taxiways = []
      state.aprons = []
      state.loaded = false
      state.error = null
    },
  },
})

export const { infrastructureLoaded, infrastructureError, clearInfrastructure } = airportInfrastructureSlice.actions

export default airportInfrastructureSlice.reducer