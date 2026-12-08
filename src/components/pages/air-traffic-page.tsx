import React, { useMemo, useState } from 'react'
import { useSelector } from 'react-redux'

import { AirTrafficTemplate } from '../templates/air-traffic-template'
import type { RootState } from '../../app/store'

interface AirTrafficPageProps {
  className?: string
}

export const AirTrafficPage: React.FC<AirTrafficPageProps> = ({
  className,
}) => {
  const entities = useSelector((state: RootState) => state.aircraft.entities)
  const aircrafts = useMemo(() => Object.values(entities), [entities])
  const [selectedIcao24, setSelectedIcao24] = useState<string | null>(null)

  const selectedAircraft =
    aircrafts.find((aircraft) => aircraft.icao24 === selectedIcao24) ?? null

  const handleAircraftSelect = (icao24: string) => {
    setSelectedIcao24((previous) => (previous === icao24 ? null : icao24))
  }

  return (
    <AirTrafficTemplate
      className={className}
      aircrafts={aircrafts}
      selectedAircraft={selectedAircraft}
      onAircraftSelect={handleAircraftSelect}
    />
  )
}
