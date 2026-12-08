import React, { useRef, useState } from 'react'

interface TooltipProps {
  children: React.ReactNode
  text: string
  placement?: 'top' | 'bottom' | 'left' | 'right'
  delay?: number
  className?: string
}

const OFFSET = 8

const placementStyle: Record<
  NonNullable<TooltipProps['placement']>,
  React.CSSProperties
> = {
  top: { bottom: `calc(100% + ${OFFSET}px)`, left: '50%', transform: 'translateX(-50%)' },
  bottom: { top: `calc(100% + ${OFFSET}px)`, left: '50%', transform: 'translateX(-50%)' },
  left: { right: `calc(100% + ${OFFSET}px)`, top: '50%', transform: 'translateY(-50%)' },
  right: { left: `calc(100% + ${OFFSET}px)`, top: '50%', transform: 'translateY(-50%)' },
}

export const Tooltip: React.FC<TooltipProps> = ({
  children,
  text,
  placement = 'top',
  delay = 0,
  className,
}) => {
  const [visible, setVisible] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const show = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => setVisible(true), delay)
  }

  const hide = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => setVisible(false), 60)
  }

  return (
    <span
      className={className}
      style={{ position: 'relative', display: 'inline-flex' }}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}

      {visible && (
        <span
          role="tooltip"
          style={{
            position: 'absolute',
            zIndex: 20,
            padding: '6px 10px',
            borderRadius: 'var(--md-sys-shape-corner-small)',
            backgroundColor: 'var(--md-sys-color-inverse-surface)',
            color: 'var(--md-sys-color-inverse-on-surface)',
            fontSize: 12,
            lineHeight: '16px',
            fontWeight: 500,
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            ...placementStyle[placement],
          }}
        >
          {text}
        </span>
      )}
    </span>
  )
}
