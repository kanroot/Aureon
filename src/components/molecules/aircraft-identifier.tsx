import React from 'react'

interface AircraftIdentifierProps {
  icao24: string
  callsign?: string
  className?: string
}

export const AircraftIdentifier: React.FC<AircraftIdentifierProps> = ({
  icao24,
  callsign,
  className,
}) => {
  return (
    <span
      className={['stack', 'stack--sm', className || '']
        .filter(Boolean)
        .join(' ')}
    >
      <span className="md-title-small">{callsign || 'Sin callsign'}</span>
      <span className="md-body-small text-muted info-field__value--mono">
        ICAO24 · {icao24 || '—'}
      </span>
    </span>
  )
}
