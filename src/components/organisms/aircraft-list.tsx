import React from 'react'
import { Icon } from '../atoms/icon'
import { Badge } from '../atoms/badge'
import type { Aircraft } from '../../features/aircraftSlice'

interface AircraftListProps {
  aircrafts: Aircraft[]
  onSelect?: (icao24: string) => void
  selectedIcao24?: string | null
  showCount?: boolean
  className?: string
}

export const AircraftList: React.FC<AircraftListProps> = ({
  aircrafts,
  onSelect,
  selectedIcao24,
  showCount = true,
  className,
}) => {
  if (aircrafts.length === 0) {
    return (
      <div className={['aircraft-list', className || ''].filter(Boolean).join(' ')}>
        <div className="empty-state">
          <Icon name="radar" />
          <span className="empty-state__title">Sin aeronaves en seguimiento</span>
          <span className="empty-state__text">
            Las aeronaves aparecerán aquí cuando la fuente de datos ADS-B
            entregue posiciones.
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className={['aircraft-list', className || ''].filter(Boolean).join(' ')}>
      {showCount && (
        <p className="md-body-small text-muted" aria-live="polite">
          {aircrafts.length}{' '}
          {aircrafts.length === 1 ? 'aeronave detectada' : 'aeronaves detectadas'}
        </p>
      )}

      <ul className="md-list" aria-label="Aeronaves en seguimiento">
        {aircrafts.map((aircraft) => {
          const selected = aircraft.icao24 === selectedIcao24

          return (
            <li key={aircraft.id}>
              <button
                type="button"
                className={[
                  'md-list-row',
                  'md-list-row--interactive',
                  selected ? 'is-selected' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-pressed={selected}
                onClick={() => onSelect?.(aircraft.icao24)}
              >
                <span className="md-list-row__icon" aria-hidden="true">
                  <Icon name="flight" filled={!aircraft.onGround} />
                </span>

                <span className="md-list-row__content">
                  <span className="md-list-row__title">
                    {aircraft.callsign || aircraft.icao24}
                  </span>
                  <span className="md-list-row__subtitle">
                    {aircraft.onGround
                      ? 'En superficie'
                      : `Altitud ${aircraft.altitude ?? '—'} ft`}
                    {!aircraft.onGround && aircraft.speed !== undefined
                      ? ` · ${aircraft.speed} kt`
                      : ''}
                  </span>
                </span>

                <span className="md-list-row__trailing">
                  <Badge variant={aircraft.onGround ? 'default' : 'info'} pill>
                    {aircraft.onGround ? 'Superficie' : 'En vuelo'}
                  </Badge>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
