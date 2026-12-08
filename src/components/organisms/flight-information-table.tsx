import React from 'react'
import { Icon } from '../atoms/icon'
import { FlightStatus, type FlightStatusValue } from '../molecules/flight-status'
import type { Flight } from '../../features/flightsSlice'

interface FlightInformationTableProps {
  flights: Flight[]
  onSelect?: (flightId: string) => void
  className?: string
}

const isFlightStatus = (value: string | undefined): value is FlightStatusValue =>
  value === 'en-route' ||
  value === 'landing' ||
  value === 'departed' ||
  value === 'arrived' ||
  value === 'delayed' ||
  value === 'cancelled' ||
  value === 'unknown'

export const FlightInformationTable: React.FC<FlightInformationTableProps> = ({
  flights,
  onSelect,
  className,
}) => {
  if (flights.length === 0) {
    return (
      <div
        className={['md-table-wrap', className || ''].filter(Boolean).join(' ')}
      >
        <div className="empty-state">
          <Icon name="departure_board" />
          <span className="empty-state__title">Sin vuelos registrados</span>
          <span className="empty-state__text">
            Cuando existan llegadas o salidas programadas aparecerán en esta
            tabla.
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className={['md-table-wrap', className || ''].filter(Boolean).join(' ')}>
      <table className="md-table">
        <thead>
          <tr>
            <th scope="col">Callsign</th>
            <th scope="col">Vuelo</th>
            <th scope="col">Origen</th>
            <th scope="col">Destino</th>
            <th scope="col">Altitud</th>
            <th scope="col">Velocidad</th>
            <th scope="col">Estado</th>
          </tr>
        </thead>
        <tbody>
          {flights.map((flight) => {
            const status: FlightStatusValue = isFlightStatus(flight.status)
              ? flight.status
              : 'unknown'

            return (
              <tr
                key={flight.id}
                tabIndex={0}
                aria-label={`Ver detalles del vuelo ${flight.callsign || flight.flightNumber || flight.id}`}
                onClick={() => onSelect?.(flight.id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    onSelect?.(flight.id)
                  }
                }}
              >
                <td className="md-table__mono">
                  {flight.callsign || 'Sin callsign'}
                </td>
                <td>{flight.flightNumber || '—'}</td>
                <td>{flight.origin || '—'}</td>
                <td>{flight.destination || '—'}</td>
                <td className="md-table__mono">
                  {flight.altitude !== undefined
                    ? `${flight.altitude} ft`
                    : '—'}
                </td>
                <td className="md-table__mono">
                  {flight.speed !== undefined ? `${flight.speed} kt` : '—'}
                </td>
                <td>
                  <FlightStatus status={status} />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
