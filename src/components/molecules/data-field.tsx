import React from 'react'

interface DataFieldProps {
  label: string
  value: string | number | null | undefined
  variant?: 'default' | 'primary' | 'error'
  showLabel?: boolean
  className?: string
  mono?: boolean
}

export const DataField: React.FC<DataFieldProps> = ({
  label,
  value,
  variant = 'default',
  showLabel = true,
  className,
  mono = false,
}) => {
  const renderedValue =
    value === null || value === undefined || value === ''
      ? 'No disponible'
      : String(value)

  const valueColor =
    variant === 'primary'
      ? 'text-primary'
      : variant === 'error'
        ? 'text-error'
        : ''

  return (
    <div className={['info-field', className || ''].filter(Boolean).join(' ')}>
      {showLabel && <span className="info-field__label">{label}</span>}
      <span
        className={[
          'info-field__value',
          valueColor,
          mono ? 'info-field__value--mono' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {renderedValue}
      </span>
    </div>
  )
}
