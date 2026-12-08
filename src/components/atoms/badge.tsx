import React from 'react'

export type BadgeVariant =
  | 'default'
  | 'primary'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'outline'

interface BadgeProps {
  children: React.ReactNode
  variant?: BadgeVariant
  pill?: boolean
  className?: string
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  pill = false,
  className,
}) => {
  return (
    <span
      className={[
        'md-badge',
        variant !== 'default' ? `md-badge--${variant}` : '',
        pill ? 'md-badge--pill' : '',
        className || '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </span>
  )
}
