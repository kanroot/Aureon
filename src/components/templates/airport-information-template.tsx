import React from 'react'
import { AirportInformationPanel } from '../organisms/airport-information-panel'
import { AirportMap } from '../organisms/airport-map'
import { Badge } from '../atoms/badge'
import { Icon } from '../atoms/icon'
import { SCEL_AIRPORT } from '../../data/airport'

const FACILITIES = [
  { id: 'terminal-1', icon: 'business', title: 'Terminal 1', detail: 'Vuelos nacionales' },
  { id: 'terminal-2', icon: 'apartment', title: 'Terminal 2', detail: 'Vuelos internacionales' },
  { id: 'tower', icon: 'cell_tower', title: 'Torre de control', detail: 'Servicio 24 horas' },
  { id: 'cargo', icon: 'local_shipping', title: 'Zona de carga', detail: 'Operación de carga aérea' },
]

interface AirportInformationTemplateProps {
  className?: string
}

export const AirportInformationTemplate: React.FC<
  AirportInformationTemplateProps
> = ({ className }) => {
  return (
    <main className={['page', className || ''].filter(Boolean).join(' ')}>
      <header className="page-header">
        <div>
          <p className="page-header__eyebrow">Infraestructura</p>
          <h1 className="page-header__title">Aeropuerto Arturo Merino Benítez</h1>
          <p className="page-header__subtitle">
            Ficha técnica y ubicación del principal aeropuerto de Chile, en
            Pudahuel, Región Metropolitana.
          </p>
        </div>
        <div className="page-header__actions">
          <Badge variant="primary" pill>
            {SCEL_AIRPORT.icao}
          </Badge>
          <Badge variant="outline" pill>
            {SCEL_AIRPORT.iata}
          </Badge>
        </div>
      </header>

      <div className="content-grid content-grid--wide-left">
        <AirportInformationPanel airport={SCEL_AIRPORT} />

        <section
          className="panel panel--map"
          aria-label="Ubicación del aeropuerto en el mapa"
        >
          <div style={{ height: 520 }}>
            <AirportMap
              center={SCEL_AIRPORT.coordinates}
              zoom={13}
              pitch={50}
            />
          </div>
        </section>
      </div>

      <section className="panel" aria-labelledby="airport-facilities">
        <div className="section-title">
          <h2 className="md-title-medium" id="airport-facilities">
            Servicios e instalaciones
          </h2>
          <span className="section-title__meta">Operación continua</span>
        </div>

        <div className="info-grid">
          {FACILITIES.map((facility) => (
            <div key={facility.id}>
              <div className="row">
                <span className="md-list-row__icon" aria-hidden="true">
                  <Icon name={facility.icon} />
                </span>
                <div className="stack stack--sm">
                  <span className="md-title-small">{facility.title}</span>
                  <span className="md-body-small text-muted">
                    {facility.detail}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
