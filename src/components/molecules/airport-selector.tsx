import React from 'react'

interface AirportSelectorProps {
  airports: { value: string; label: string }[]
  value?: string
  onChange?: (value: string) => void
  label?: string
  className?: string
}

export const AirportSelector: React.FC<AirportSelectorProps> = ({
  airports,
  value,
  onChange,
  label = 'Aeropuerto',
  className,
}) => {
  return (
    <label
      className={['stack', 'stack--sm', className || ''].filter(Boolean).join(' ')}
    >
      <span className="info-field__label">{label}</span>
      <select
        value={value || ''}
        onChange={(event) => onChange?.(event.target.value)}
        style={{
          height: 48,
          padding: '0 12px',
          borderRadius: 'var(--md-sys-shape-corner-small)',
          border: '1px solid var(--md-sys-color-outline)',
          backgroundColor: 'var(--md-sys-color-surface-container-lowest)',
          color: 'var(--md-sys-color-on-surface)',
        }}
      >
        {airports.map((airport) => (
          <option key={airport.value} value={airport.value}>
            {airport.label}
          </option>
        ))}
      </select>
    </label>
  )
}
