import React from 'react'
import { Badge, type BadgeVariant } from '../atoms/badge'

export type FlightStatusValue =
  | 'en-route'
  | 'landing'
  | 'departed'
  | 'arrived'
  | 'delayed'
  | 'cancelled'
  | 'unknown'

interface FlightStatusProps {
  status: FlightStatusValue
  className?: string
}

const STATUS_LABEL: Record<FlightStatusValue, string> = {
  'en-route': 'En ruta',
  landing: 'Aterrizando',
  departed: 'Despegado',
  arrived: 'Arribado',
  delayed: 'Demorado',
  cancelled: 'Cancelado',
  unknown: 'Desconocido',
}

const STATUS_VARIANT: Record<FlightStatusValue, BadgeVariant> = {
  'en-route': 'info',
  landing: 'primary',
  departed: 'success',
  arrived: 'success',
  delayed: 'warning',
  cancelled: 'error',
  unknown: 'default',
}

export const FlightStatus: React.FC<FlightStatusProps> = ({
  status,
  className,
}) => {
  return (
    <Badge variant={STATUS_VARIANT[status]} pill className={className}>
      {STATUS_LABEL[status]}
    </Badge>
  )
}
