import { configureStore } from '@reduxjs/toolkit'

import aircraftReducer from '../features/aircraftSlice'
import airportInfrastructureReducer from '../features/airportInfrastructureSlice'
import flightsReducer from '../features/flightsSlice'
import mapReducer from '../features/mapSlice'

export const store = configureStore({
  reducer: {
    aircraft: aircraftReducer,
    airportInfrastructure: airportInfrastructureReducer,
    flights: flightsReducer,
    map: mapReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persisted/PURGE', 'persistent/REHYDRATE'],
      },
    }),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
