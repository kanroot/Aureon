import React from 'react'

interface DividerProps {
  orientation?: 'horizontal' | 'vertical'
  className?: string
}

export const Divider: React.FC<DividerProps> = ({
  orientation = 'horizontal',
  className,
}) => {
  if (orientation === 'vertical') {
    return (
      <span
        role="separator"
        aria-orientation="vertical"
        className={className}
        style={{
          display: 'inline-block',
          width: 1,
          height: 24,
          backgroundColor: 'var(--md-sys-color-outline-variant)',
          flexShrink: 0,
        }}
      />
    )
  }

  return (
    <hr
      className={['divider', className || ''].filter(Boolean).join(' ')}
      style={{ marginBlock: 8 }}
    />
  )
}
