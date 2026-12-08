import React from 'react'
import { Icon } from '../atoms/icon'

interface LayerToggleProps {
  label: string
  isActive: boolean
  onToggle: () => void
  count?: number
  icon?: string
  description?: string
  className?: string
}

export const LayerToggle: React.FC<LayerToggleProps> = ({
  label,
  isActive,
  onToggle,
  count,
  icon = 'layers',
  description,
  className,
}) => {
  const meta =
    description ??
    (count !== undefined
      ? `${count} ${count === 1 ? 'elemento' : 'elementos'}`
      : undefined)

  return (
    <label
      className={['layer-row', className || ''].filter(Boolean).join(' ')}
    >
      <span className="md-list-row__icon" aria-hidden="true">
        <Icon name={icon} filled={isActive} />
      </span>

      <span className="layer-row__content">
        <span className="layer-row__label">{label}</span>
        {meta && <span className="layer-row__meta">{meta}</span>}
      </span>

      <input
        type="checkbox"
        className="md-checkbox"
        checked={isActive}
        onChange={onToggle}
      />
    </label>
  )
}
