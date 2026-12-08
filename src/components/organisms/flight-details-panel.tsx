import React from 'react'
import { Icon } from '../atoms/icon'
import { DataField } from '../molecules/data-field'
import { FlightStatus, type FlightStatusValue } from '../molecules/flight-status'

interface FlightDetailsPanelProps {
  flight?: {
    id: string
    callsign?: string
    flightNumber?: string
    origin?: string
    destination?: string
    altitude?: number
    speed?: number
    heading?: number
    status?: string
    timestamp: number
  } | null
  onSelect?: () => void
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

export const FlightDetailsPanel: React.FC<FlightDetailsPanelProps> = ({
  flight,
  onSelect,
  className,
}) => {
  if (!flight) return null

  const status: FlightStatusValue = isFlightStatus(flight.status)
    ? flight.status
    : 'unknown'

  return (
    <section
      className={['panel', className || ''].filter(Boolean).join(' ')}
      aria-labelledby="flight-details-title"
    >
      <div className="section-title">
        <div className="row">
          <span className="md-list-row__icon" aria-hidden="true">
            <Icon name="flight_takeoff" filled />
          </span>
          <div className="stack stack--sm">
            <h2 className="md-title-small" id="flight-details-title">
              {flight.callsign || flight.flightNumber || 'Vuelo sin identificar'}
            </h2>
            <span className="md-body-small text-muted">
              {flight.origin || '—'} → {flight.destination || '—'}
            </span>
          </div>
        </div>
        <FlightStatus status={status} />
      </div>

      <div className="info-grid" style={{ marginTop: 16 }}>
        <DataField label="Número de vuelo" value={flight.flightNumber || '—'} mono />
        <DataField label="Origen" value={flight.origin || '—'} />
        <DataField label="Destino" value={flight.destination || '—'} />
        <DataField
          label="Altitud"
          value={flight.altitude !== undefined ? `${flight.altitude} ft` : '—'}
          mono
        />
        <DataField
          label="Velocidad"
          value={flight.speed !== undefined ? `${flight.speed} kt` : '—'}
          mono
        />
        <DataField
          label="Rumbo"
          value={flight.heading !== undefined ? `${flight.heading}°` : '—'}
          mono
        />
      </div>

      {onSelect && (
        <div className="row" style={{ marginTop: 16, justifyContent: 'flex-end' }}>
          <button
            type="button"
            className="md-button md-button--tonal"
            onClick={onSelect}
          >
            <Icon name="open_in_new" />
            <span>Ver información completa</span>
          </button>
        </div>
      )}
    </section>
  )
}
