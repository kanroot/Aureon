import React, { useState } from 'react'
import { AirportMap } from '../organisms/airport-map'
import { AircraftList } from '../organisms/aircraft-list'
import { AircraftDetailsPanel } from '../organisms/aircraft-details-panel'
import { LayerControlPanel } from '../organisms/layer-control-panel'
import { Badge } from '../atoms/badge'
import { SCEL_AIRPORT } from '../../data/airport'
import type { Aircraft } from '../../features/aircraftSlice'

interface AirTrafficTemplateProps {
  aircrafts: Aircraft[]
  selectedAircraft?: Aircraft | null
  onAircraftSelect?: (icao24: string) => void
  className?: string
}

export const AirTrafficTemplate: React.FC<AirTrafficTemplateProps> = ({
  aircrafts,
  selectedAircraft,
  onAircraftSelect,
  className,
}) => {
  const [activeLayers, setActiveLayers] = useState<Record<string, boolean>>({
    aircraft: true,
    infrastructure: true,
  })

  const toggleLayer = (layerId: string) => {
    setActiveLayers((previous) => ({
      ...previous,
      [layerId]: !previous[layerId],
    }))
  }

  const allActive =
    activeLayers.aircraft && activeLayers.infrastructure

  const layers = [
    {
      id: 'aircraft',
      label: 'Aeronaves',
      icon: 'flight',
      isActive: activeLayers.aircraft,
      count: aircrafts.length,
      onToggle: () => toggleLayer('aircraft'),
      description: `${aircrafts.length} en seguimiento`,
    },
    {
      id: 'infrastructure',
      label: 'Infraestructura',
      icon: 'layers',
      isActive: activeLayers.infrastructure,
      count: SCEL_AIRPORT.runways.length,
      onToggle: () => toggleLayer('infrastructure'),
      description: 'Pistas y plataformas',
    },
  ]

  return (
    <section
      className={['map-workspace', className || ''].filter(Boolean).join(' ')}
      aria-label="Mapa de tráfico aéreo"
    >
      <div className="map-workspace__canvas">
        <AirportMap
          center={SCEL_AIRPORT.coordinates}
          zoom={11}
          pitch={50}
        />
      </div>

      <aside className="side-sheet map-workspace__sheet" aria-label="Seguimiento de aeronaves">
        <header className="side-sheet__header">
          <div className="stack stack--sm">
            <h2 className="md-title-medium">Tráfico aéreo</h2>
            <p className="md-body-small text-muted">
              SCEL · Espacio aéreo de Santiago
            </p>
          </div>
          <span className="status-pill">
            <span className="status-pill__dot" aria-hidden="true" />
            <span className="status-pill__label">En vivo</span>
          </span>
        </header>

        <div className="side-sheet__body">
          <section className="side-sheet__section">
            <LayerControlPanel
              layers={layers}
              onToggleAll={() =>
                setActiveLayers({
                  aircraft: !allActive,
                  infrastructure: !allActive,
                })
              }
            />
          </section>

          <section className="side-sheet__section">
            <div className="side-sheet__section-title">
              <h3>Aeronaves</h3>
              <Badge pill>{aircrafts.length}</Badge>
            </div>
            <AircraftList
              aircrafts={aircrafts}
              onSelect={onAircraftSelect}
              selectedIcao24={selectedAircraft?.icao24 ?? null}
              showCount={false}
            />
          </section>

          {selectedAircraft && (
            <AircraftDetailsPanel aircraft={selectedAircraft} />
          )}
        </div>
      </aside>
    </section>
  )
}
