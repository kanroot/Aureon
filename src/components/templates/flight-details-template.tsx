import React from 'react'
import { FlightDetailsPanel } from '../organisms/flight-details-panel'
import { Icon } from '../atoms/icon'
import { Badge } from '../atoms/badge'
import type { Flight } from '../../features/flightsSlice'

interface FlightDetailsTemplateProps {
  flight?: Flight | null
  onBack?: () => void
  className?: string
}

export const FlightDetailsTemplate: React.FC<FlightDetailsTemplateProps> = ({
  flight,
  onBack,
  className,
}) => {
  return (
    <main className={['page', className || ''].filter(Boolean).join(' ')}>
      {onBack && (
        <div>
          <button
            type="button"
            className="md-button md-button--text"
            onClick={onBack}
          >
            <Icon name="arrow_back" />
            <span>Volver a vuelos</span>
          </button>
        </div>
      )}

      <header className="page-header">
        <div>
          <p className="page-header__eyebrow">Detalle del vuelo</p>
          <h1 className="page-header__title">
            {flight?.callsign || flight?.flightNumber || 'Vuelo sin identificar'}
          </h1>
          <p className="page-header__subtitle">
            {flight
              ? `${flight.origin || '—'} → ${flight.destination || '—'}`
              : 'No se encontró información para el vuelo seleccionado.'}
          </p>
        </div>
        {flight?.airline && (
          <div className="page-header__actions">
            <Badge variant="outline" pill>
              {flight.airline}
            </Badge>
            {flight.aircraftType && (
              <Badge variant="info" pill>
                {flight.aircraftType}
              </Badge>
            )}
          </div>
        )}
      </header>

      {flight ? (
        <FlightDetailsPanel flight={flight} />
      ) : (
        <section className="panel">
          <div className="empty-state">
            <Icon name="flight" />
            <span className="empty-state__title">Vuelo no disponible</span>
            <span className="empty-state__text">
              Vuelve a la lista de vuelos y selecciona un registro válido.
            </span>
          </div>
        </section>
      )}
    </main>
  )
}
