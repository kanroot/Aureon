import React from 'react'

interface IconProps {
  name: string
  size?: number
  filled?: boolean
  className?: string
  style?: React.CSSProperties
  label?: string
}

export const Icon: React.FC<IconProps> = ({
  name,
  size = 24,
  filled = false,
  className,
  style,
  label,
}) => {
  const weight = filled ? 500 : 400

  return (
    <span
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
      className={`material-symbols-outlined ${className || ''}`.trim()}
      style={{
        fontSize: size,
        fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' ${weight}, 'GRAD' 0, 'opsz' ${size}`,
        ...style,
      }}
    >
      {name}
    </span>
  )
}
