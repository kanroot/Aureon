import React from 'react'
import { DataField } from './data-field'

interface InformationRowProps {
  label: string
  value: string | number | null | undefined
  variant?: 'default' | 'primary' | 'error'
  mono?: boolean
  className?: string
}

export const InformationRow: React.FC<InformationRowProps> = ({
  label,
  value,
  variant,
  mono,
  className,
}) => {
  return (
    <DataField
      label={label}
      value={value}
      variant={variant}
      mono={mono}
      showLabel
      className={className}
    />
  )
}
