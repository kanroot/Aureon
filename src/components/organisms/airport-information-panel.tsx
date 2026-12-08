import React from 'react'
import { Badge } from '../atoms/badge'
import { Icon } from '../atoms/icon'
import { InformationRow } from '../molecules/information-row'

interface AirportInformationPanelProps {
  airport: {
    name: string
    icao: string
    iata: string
    coordinates: [number, number]
    elevation?: number
    runways: { name: string; length: number; width: number }[]
    gates?: number
    stands?: number
  }
  className?: string
}

export const AirportInformationPanel: React.FC<
  AirportInformationPanelProps
> = ({ airport, className }) => {
  return (
    <section
      className={['panel', className || ''].filter(Boolean).join(' ')}
      aria-labelledby="airport-info-title"
    >
      <div className="section-title">
        <h2 className="md-title-medium" id="airport-info-title">
          Información del aeropuerto
        </h2>
        <Badge variant="primary" pill>
          {airport.icao}
        </Badge>
      </div>

      <div className="info-grid">
        <InformationRow
          label="Nombre"
          value={airport.name}
          className="info-field--wide"
        />
        <InformationRow label="Código ICAO" value={airport.icao} mono />
        <InformationRow label="Código IATA" value={airport.iata} mono />
        <InformationRow
          label="Coordenadas"
          value={`${airport.coordinates[1].toFixed(3)}°, ${airport.coordinates[0].toFixed(3)}°`}
          mono
        />
        {airport.elevation !== undefined && (
          <InformationRow
            label="Elevación"
            value={`${airport.elevation.toLocaleString('es-CL')} ft`}
            mono
          />
        )}
        {airport.gates !== undefined && (
          <InformationRow label="Puertas" value={airport.gates} mono />
        )}
        {airport.stands !== undefined && (
          <InformationRow
            label="Posiciones de estacionamiento"
            value={airport.stands}
            mono
          />
        )}
      </div>

      <hr className="divider" style={{ margin: '20px 0 16px' }} />

      <div className="section-title">
        <h3 className="md-title-small">Pistas</h3>
        <span className="section-title__meta">
          {airport.runways.length}{' '}
          {airport.runways.length === 1 ? 'pista' : 'pistas'}
        </span>
      </div>

      <div className="runway-grid">
        {airport.runways.map((runway) => (
          <article className="runway-card" key={runway.name}>
            <div className="runway-card__top">
              <span className="runway-card__name">{runway.name}</span>
              <Icon name="flight_takeoff" className="text-primary" />
            </div>
            <div className="runway-card__meta">
              <Icon name="straighten" />
              <span>
                {runway.length.toLocaleString('es-CL')} m × {runway.width} m
              </span>
            </div>
            <div className="runway-card__meta">
              <Icon name="layers" />
              <span>Superficie pavimentada</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
