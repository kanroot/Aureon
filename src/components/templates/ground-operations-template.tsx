import React, { useState } from 'react'
import { AirportMap } from '../organisms/airport-map'
import { LayerControlPanel } from '../organisms/layer-control-panel'
import { Badge } from '../atoms/badge'
import { Icon } from '../atoms/icon'
import { SCEL_AIRPORT } from '../../data/airport'

interface GroundOperationsTemplateProps {
  className?: string
}

export const GroundOperationsTemplate: React.FC<
  GroundOperationsTemplateProps
> = ({ className }) => {
  const [activeLayers, setActiveLayers] = useState<Record<string, boolean>>({
    runways: true,
    taxiways: true,
    aprons: true,
  })

  const toggleLayer = (layerId: string) => {
    setActiveLayers((previous) => ({
      ...previous,
      [layerId]: !previous[layerId],
    }))
  }

  const layerDefinitions = [
    {
      id: 'runways',
      label: 'Pistas',
      icon: 'straighten',
      description: 'Configuraciones activas',
      count: 2,
    },
    {
      id: 'taxiways',
      label: 'Calles de rodaje',
      icon: 'alt_route',
      description: 'Rutas de superficie',
      count: 5,
    },
    {
      id: 'aprons',
      label: 'Plataformas',
      icon: 'local_parking',
      description: 'Posiciones y puertas',
      count: 12,
    },
  ]

  const layers = layerDefinitions.map((layer) => ({
    ...layer,
    isActive: activeLayers[layer.id],
    onToggle: () => toggleLayer(layer.id),
  }))

  const allActive = layerDefinitions.every((layer) => activeLayers[layer.id])

  return (
    <section
      className={['map-workspace', className || ''].filter(Boolean).join(' ')}
      aria-label="Mapa de operaciones en superficie"
    >
      <div className="map-workspace__canvas">
        <AirportMap
          center={SCEL_AIRPORT.coordinates}
          zoom={14}
          pitch={55}
        />
      </div>

      <aside
        className="side-sheet map-workspace__sheet"
        aria-label="Panel de operaciones en superficie"
      >
        <header className="side-sheet__header">
          <div className="stack stack--sm">
            <h2 className="md-title-medium">Operaciones en superficie</h2>
            <p className="md-body-small text-muted">
              Rodaje, plataforma y pistas de SCEL
            </p>
          </div>
          <Badge variant="success" pill>
            Normal
          </Badge>
        </header>

        <div className="side-sheet__body">
          <section className="side-sheet__section">
            <LayerControlPanel
              layers={layers}
              onToggleAll={() =>
                setActiveLayers({
                  runways: !allActive,
                  taxiways: !allActive,
                  aprons: !allActive,
                })
              }
            />
          </section>

          <section className="side-sheet__section">
            <div className="side-sheet__section-title">
              <h3>Resumen de superficie</h3>
            </div>

            <div className="info-grid" style={{ padding: '0 8px 8px' }}>
              <div className="info-field">
                <span className="info-field__label">Pistas</span>
                <span className="info-field__value info-field__value--mono">
                  2
                </span>
              </div>
              <div className="info-field">
                <span className="info-field__label">Calles de rodaje</span>
                <span className="info-field__value info-field__value--mono">
                  5
                </span>
              </div>
              <div className="info-field">
                <span className="info-field__label">Plataformas</span>
                <span className="info-field__value info-field__value--mono">
                  12
                </span>
              </div>
              <div className="info-field">
                <span className="info-field__label">Posiciones</span>
                <span className="info-field__value info-field__value--mono">
                  {SCEL_AIRPORT.stands}
                </span>
              </div>
            </div>
          </section>

          <section className="side-sheet__section">
            <div className="side-sheet__section-title">
              <h3>Pistas</h3>
              <span className="section-title__meta">Operación mixta</span>
            </div>

            <div className="runway-grid" style={{ padding: '0 8px 8px' }}>
              {SCEL_AIRPORT.runways.map((runway) => (
                <article className="runway-card" key={runway.name}>
                  <div className="runway-card__top">
                    <span className="runway-card__name">{runway.name}</span>
                    <Badge variant="success" pill>
                      Activa
                    </Badge>
                  </div>
                  <div className="runway-card__meta">
                    <Icon name="straighten" />
                    <span>
                      {runway.length.toLocaleString('es-CL')} m ×{' '}
                      {runway.width} m
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </aside>
    </section>
  )
}
