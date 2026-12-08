import React from 'react'

interface IconButtonProps {
  children: React.ReactNode
  variant?: 'standard' | 'filled'
  size?: 'sm' | 'md'
  disabled?: boolean
  onClick?: () => void
  'aria-label': string
  'aria-pressed'?: boolean
  'aria-haspopup'?: 'dialog' | 'menu' | 'listbox' | 'true'
  className?: string
}

export const IconButton: React.FC<IconButtonProps> = ({
  children,
  variant = 'standard',
  size = 'md',
  disabled = false,
  'aria-label': ariaLabel,
  'aria-pressed': ariaPressed,
  'aria-haspopup': ariaHaspopup,
  onClick,
  className,
}) => {
  return (
    <button
      type="button"
      className={[
        'md-icon-button',
        variant === 'filled' ? 'md-icon-button--filled' : '',
        size === 'sm' ? 'md-icon-button--small' : '',
        className || '',
      ]
        .filter(Boolean)
        .join(' ')}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-pressed={ariaPressed}
      aria-haspopup={ariaHaspopup}
    >
      {children}
    </button>
  )
}
