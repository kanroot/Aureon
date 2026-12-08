import React from 'react'
import type { BadgeVariant } from './badge'

interface ChipProps {
  children: React.ReactNode
  variant?: BadgeVariant
  interactive?: boolean
  onClick?: () => void
  className?: string
}

const CHIP_VARIANT: Record<BadgeVariant, string> = {
  default: 'md-badge md-badge--outline',
  outline: 'md-badge md-badge--outline',
  primary: 'md-badge md-badge--primary',
  success: 'md-badge md-badge--success',
  warning: 'md-badge md-badge--warning',
  error: 'md-badge md-badge--error',
  info: 'md-badge md-badge--info',
}

export const Chip: React.FC<ChipProps> = ({
  children,
  variant = 'default',
  interactive = false,
  onClick,
  className,
}) => {
  const classes = [
    CHIP_VARIANT[variant],
    'md-badge--pill',
    className || '',
  ]
    .filter(Boolean)
    .join(' ')

  if (interactive && onClick) {
    return (
      <button
        type="button"
        className={classes}
        style={{ border: '1px solid var(--md-sys-color-outline-variant)' }}
        onClick={onClick}
      >
        {children}
      </button>
    )
  }

  return <span className={classes}>{children}</span>
}
