import React from 'react'
import { Badge } from '../atoms/badge'
import { DataField } from '../molecules/data-field'
import { Icon } from '../atoms/icon'
import type { Aircraft } from '../../features/aircraftSlice'

interface AircraftDetailsPanelProps {
  aircraft?: Aircraft | null
  onSelect?: () => void
  className?: string
}

export const AircraftDetailsPanel: React.FC<AircraftDetailsPanelProps> = ({
  aircraft,
  onSelect,
  className,
}) => {
  if (!aircraft) return null

  return (
    <section
      className={['panel', className || ''].filter(Boolean).join(' ')}
      aria-label={`Detalles de ${aircraft.callsign || aircraft.icao24}`}
    >
      <div className="section-title">
        <div className="row">
          <span className="md-list-row__icon" aria-hidden="true">
            <Icon name="flight" filled />
          </span>
          <div className="stack stack--sm">
            <span className="md-title-small">
              {aircraft.callsign || 'Sin callsign'}
            </span>
            <span className="md-body-small text-muted">
              ICAO24 · {aircraft.icao24}
            </span>
          </div>
        </div>
        <Badge variant={aircraft.onGround ? 'default' : 'info'} pill>
          {aircraft.onGround ? 'Superficie' : 'En vuelo'}
        </Badge>
      </div>

      <div className="info-grid" style={{ marginTop: 16 }}>
        <DataField
          label="Altitud"
          value={aircraft.altitude !== undefined ? `${aircraft.altitude} ft` : '—'}
          mono
        />
        <DataField
          label="Velocidad"
          value={aircraft.speed !== undefined ? `${aircraft.speed} kt` : '—'}
          mono
        />
        <DataField
          label="Rumbo"
          value={aircraft.heading !== undefined ? `${aircraft.heading}°` : '—'}
          mono
        />
        <DataField
          label="Posición"
          value={`${aircraft.coordinates[1].toFixed(3)}, ${aircraft.coordinates[0].toFixed(3)}`}
          mono
        />
      </div>

      {onSelect && (
        <div className="row" style={{ marginTop: 16, justifyContent: 'flex-end' }}>
          <button
            type="button"
            className="md-button md-button--text"
            onClick={onSelect}
          >
            Ver información completa
          </button>
        </div>
      )}
    </section>
  )
}
