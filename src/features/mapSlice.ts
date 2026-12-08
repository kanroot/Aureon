import { createSlice } from '@reduxjs/toolkit'

export interface MapState {
  center: [number, number]
  zoom: number
  heading: number
  pitch: number
  style: 'light' | 'dark'
  timezone: string
  locale: string
  showLabels: boolean
  showWeather: boolean
  autoRefresh: boolean
}

const initialState: MapState = {
  center: [-70.768, -33.616],
  zoom: 11,
  heading: 0,
  pitch: 60,
  style: 'light',
  timezone: 'America/Santiago',
  locale: 'en-US',
  showLabels: true,
  showWeather: false,
  autoRefresh: true,
}

export const mapSlice = createSlice({
  name: 'map',
  initialState,
  reducers: {
    mapCenterChanged: (state, action) => {
      ;(state as any).center = (action as any).payload
    },
    mapZoomChanged: (state, action) => {
      ;(state as any).zoom = (action as any).payload
    },
    mapStyleChanged: (state, action) => {
      ;(state as any).style = (action as any).payload
    },
    mapHeadingChanged: (state, action) => {
      ;(state as any).heading = (action as any).payload
    },
    mapPitchChanged: (state, action) => {
      ;(state as any).pitch = (action as any).payload
    },
    mapSettingsUpdated: (state, action) => {
      ;(state as any) = { ...state, ...(action as any).payload }
    },
    setMapLoaded: (state) => {
      ;(state as any).loaded = true
    },
  },
})

export const {
  mapCenterChanged,
  mapZoomChanged,
  mapStyleChanged,
  mapHeadingChanged,
  mapPitchChanged,
  mapSettingsUpdated,
  setMapLoaded,
} = mapSlice.actions

export default mapSlice.reducer