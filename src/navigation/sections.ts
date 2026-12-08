export type SectionId =
  | 'dashboard'
  | 'air-traffic'
  | 'ground-operations'
  | 'flights'
  | 'airport-information'

export interface AppSection {
  id: SectionId
  label: string
  icon: string
  description: string
}

export const APP_SECTIONS: AppSection[] = [
  {
    id: 'dashboard',
    label: 'Panel',
    icon: 'space_dashboard',
    description: 'Resumen operacional del aeropuerto',
  },
  {
    id: 'air-traffic',
    label: 'Tráfico aéreo',
    icon: 'radar',
    description: 'Aeronaves en el espacio aéreo de Santiago',
  },
  {
    id: 'ground-operations',
    label: 'Operaciones',
    icon: 'airport_shuttle',
    description: 'Movimiento en superficie y plataforma',
  },
  {
    id: 'flights',
    label: 'Vuelos',
    icon: 'flight_takeoff',
    description: 'Llegadas, salidas y estado de vuelos',
  },
  {
    id: 'airport-information',
    label: 'Aeropuerto',
    icon: 'location_city',
    description: 'Infraestructura del Aeropuerto Arturo Merino Benítez',
  },
]
