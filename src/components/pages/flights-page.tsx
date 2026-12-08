import React, { useMemo, useState } from 'react'

import { FlightDetailsTemplate } from '../templates/flight-details-template'
import { FlightInformationTable } from '../organisms/flight-information-table'
import { SearchField } from '../molecules/search-field'
import { Badge } from '../atoms/badge'
import { Icon } from '../atoms/icon'
import { DEMO_FLIGHTS } from '../../data/demoFlights'
import type { Flight } from '../../features/flightsSlice'

type FlightFilter = 'all' | 'active' | 'delayed'

const FILTERS: { id: FlightFilter; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'active', label: 'En operación' },
  { id: 'delayed', label: 'Demorados' },
]

interface FlightsPageProps {
  className?: string
}

export const FlightsPage: React.FC<FlightsPageProps> = ({ className }) => {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<FlightFilter>('all')
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null)

  const flights = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return DEMO_FLIGHTS.filter((flight) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        [flight.callsign, flight.flightNumber, flight.origin, flight.destination]
          .filter(Boolean)
          .some((value) => value!.toLowerCase().includes(normalizedQuery))

      const matchesFilter =
        filter === 'all' ||
        (filter === 'active' &&
          (flight.status === 'en-route' ||
            flight.status === 'landing' ||
            flight.status === 'departed')) ||
        (filter === 'delayed' && flight.status === 'delayed')

      return matchesQuery && matchesFilter
    })
  }, [filter, query])

  if (selectedFlight) {
    return (
      <FlightDetailsTemplate
        className={className}
        flight={selectedFlight}
        onBack={() => setSelectedFlight(null)}
      />
    )
  }

  return (
    <main className={['page', className || ''].filter(Boolean).join(' ')}>
      <header className="page-header">
        <div>
          <p className="page-header__eyebrow">Operación de vuelos</p>
          <h1 className="page-header__title">Vuelos</h1>
          <p className="page-header__subtitle">
            Llegadas, salidas y estado de los vuelos asociados a Santiago
            (SCEL). Selecciona una fila para ver el detalle.
          </p>
        </div>
        <div className="page-header__actions">
          <Badge variant="outline" pill>
            Datos de demostración
          </Badge>
        </div>
      </header>

      <div className="row row--between row--wrap">
        <SearchField
          placeholder="Buscar callsign, origen o destino"
          value={query}
          onChange={setQuery}
          label="Buscar vuelos"
        />

        <div className="row row--wrap" role="group" aria-label="Filtrar vuelos">
          {FILTERS.map((option) => {
            const active = filter === option.id

            return (
              <button
                key={option.id}
                type="button"
                className={[
                  'md-button',
                  'md-button--sm',
                  active ? 'md-button--tonal' : 'md-button--text',
                ].join(' ')}
                aria-pressed={active}
                onClick={() => setFilter(option.id)}
              >
                {option.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="row row--between">
        <span className="md-body-small text-muted" aria-live="polite">
          {flights.length} {flights.length === 1 ? 'vuelo' : 'vuelos'}
        </span>
        <span className="row md-body-small text-muted">
          <Icon name="update" size={16} />
          Actualizado hace un momento
        </span>
      </div>

      <FlightInformationTable
        flights={flights}
        onSelect={(flightId) => {
          const match = DEMO_FLIGHTS.find((flight) => flight.id === flightId)
          setSelectedFlight(match ?? null)
        }}
      />
    </main>
  )
}
