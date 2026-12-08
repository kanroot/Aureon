import React from 'react'
import { LayerToggle } from '../molecules/layer-toggle'

interface LayerControlPanelProps {
  layers: {
    id: string
    label: string
    isActive: boolean
    onToggle: () => void
    count?: number
    icon?: string
    description?: string
  }[]
  onToggleAll?: () => void
  className?: string
}

export const LayerControlPanel: React.FC<LayerControlPanelProps> = ({
  layers,
  onToggleAll,
  className,
}) => {
  return (
    <div className={['layer-control-panel', className || ''].filter(Boolean).join(' ')}>
      <div className="side-sheet__section-title">
        <h3>Capas de información</h3>
        {onToggleAll && (
          <button
            type="button"
            className="md-button md-button--text md-button--sm"
            onClick={onToggleAll}
          >
            Todas
          </button>
        )}
      </div>

      <div className="md-list">
        {layers.map((layer) => (
          <LayerToggle
            key={layer.id}
            label={layer.label}
            isActive={layer.isActive}
            onToggle={layer.onToggle}
            count={layer.count}
            icon={layer.icon}
            description={layer.description}
          />
        ))}
      </div>
    </div>
  )
}
