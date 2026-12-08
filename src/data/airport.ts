export interface AirportInfo {
  name: string
  icao: string
  iata: string
  coordinates: [number, number]
  elevation: number
  runways: { name: string; length: number; width: number }[]
  gates: number
  stands: number
}

export const SCEL_AIRPORT: AirportInfo = {
  name: 'Aeropuerto Internacional Arturo Merino Benítez',
  icao: 'SCEL',
  iata: 'SCL',
  coordinates: [-70.768, -33.616],
  elevation: 1596,
  runways: [
    { name: '17L/35R', length: 3750, width: 55 },
    { name: '17R/35L', length: 3800, width: 45 },
  ],
  gates: 28,
  stands: 120,
}

export const SANTIAGO_CENTER: [number, number] = [-70.768, -33.616]
