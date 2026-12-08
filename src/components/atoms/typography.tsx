import React from 'react'

export type TypographyVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'body'
  | 'caption'
  | 'subtitle'

type TypographyColor =
  | 'default'
  | 'inherit'
  | 'primary'
  | 'secondary'
  | 'error'
  | 'success'

interface TypographyProps {
  children: React.ReactNode
  variant?: TypographyVariant
  color?: TypographyColor
  className?: string
  style?: React.CSSProperties
  as?: React.ElementType
  noWrap?: boolean
}

const VARIANT_CLASS: Record<TypographyVariant, string> = {
  h1: 'md-headline-large',
  h2: 'md-headline-medium',
  h3: 'md-headline-small',
  h4: 'md-title-large',
  h5: 'md-title-medium',
  h6: 'md-title-small',
  body: 'md-body-large',
  caption: 'md-body-small',
  subtitle: 'md-body-medium',
}

const COLOR_CLASS: Record<Exclude<TypographyColor, 'inherit'>, string> = {
  default: '',
  primary: 'text-primary',
  secondary: 'text-muted',
  error: 'text-error',
  success: 'text-success',
}

export const Typography: React.FC<TypographyProps> = ({
  children,
  variant = 'body',
  color = 'default',
  className,
  style,
  as,
  noWrap = false,
}) => {
  const Component = (as || 'span') as React.ElementType

  return (
    <Component
      className={[
        VARIANT_CLASS[variant],
        color === 'inherit' ? '' : COLOR_CLASS[color],
        noWrap ? 'truncate' : '',
        className || '',
      ]
        .filter(Boolean)
        .join(' ')}
      style={{
        ...(color === 'inherit' ? { color: 'inherit' } : {}),
        ...style,
      }}
    >
      {children}
    </Component>
  )
}
