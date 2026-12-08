import React from 'react'
import { Icon } from '../atoms/icon'

interface MapControlProps {
  onZoomIn?: () => void
  onZoomOut?: () => void
  onRecenter?: () => void
  className?: string
}

export const MapControl: React.FC<MapControlProps> = ({
  onZoomIn,
  onZoomOut,
  onRecenter,
  className,
}) => {
  return (
    <div
      className={['airport-map__controls', className || '']
        .filter(Boolean)
        .join(' ')}
      role="group"
      aria-label="Controles del mapa"
    >
      <button
        type="button"
        className="md-icon-button md-icon-button--small"
        aria-label="Acercar el mapa"
        onClick={onZoomIn}
      >
        <Icon name="add" />
      </button>
      <button
        type="button"
        className="md-icon-button md-icon-button--small"
        aria-label="Alejar el mapa"
        onClick={onZoomOut}
      >
        <Icon name="remove" />
      </button>
      <button
        type="button"
        className="md-icon-button md-icon-button--small"
        aria-label="Centrar en el aeropuerto"
        onClick={onRecenter}
      >
        <Icon name="my_location" />
      </button>
    </div>
  )
}
