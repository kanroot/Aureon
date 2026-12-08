import React from 'react'

interface ButtonProps {
  children: React.ReactNode
  variant?: 'filled' | 'outlined' | 'text' | 'tonal'
  size?: 'sm' | 'md'
  disabled?: boolean
  onClick?: () => void
  className?: string
  type?: 'button' | 'submit' | 'reset'
  'aria-label'?: string
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'outlined',
  size = 'md',
  disabled = false,
  onClick,
  className,
  type = 'button',
  'aria-label': ariaLabel,
}) => {
  return (
    <button
      type={type}
      className={[
        'md-button',
        `md-button--${variant}`,
        size === 'sm' ? 'md-button--sm' : '',
        className || '',
      ]
        .filter(Boolean)
        .join(' ')}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  )
}
