import React, { useEffect, useRef, useState } from 'react'
import maplibregl from 'maplibre-gl'

import { MapControl } from '../molecules/map-control'
import { useAppTheme } from '../../theme/ThemeProvider'

const LIGHT_STYLE = 'https://tiles.openfreemap.org/styles/positron'
const DARK_STYLE = 'https://tiles.openfreemap.org/styles/dark'

const DEFAULT_CENTER: [number, number] = [-70.768, -33.616]

interface AirportMapProps {
  center?: [number, number]
  zoom?: number
  pitch?: number
  className?: string
}

export const AirportMap: React.FC<AirportMapProps> = ({
  center = DEFAULT_CENTER,
  zoom = 11,
  pitch = 45,
  className,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<maplibregl.Map | null>(null)
  const initialRef = useRef({ center, zoom, pitch })
  const themeRef = useRef<'light' | 'dark'>('light')
  const { theme } = useAppTheme()

  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    themeRef.current = theme
  }, [theme])

  useEffect(() => {
    const container = containerRef.current
    if (!container || mapRef.current) return

    const initial = initialRef.current
    const map = new maplibregl.Map({
      container,
      style:
        themeRef.current === 'dark' ? DARK_STYLE : LIGHT_STYLE,
      center: initial.center,
      zoom: initial.zoom,
      pitch: initial.pitch,
      bearing: 0,
      attributionControl: false,
    })

    map.addControl(
      new maplibregl.AttributionControl({ compact: true }),
      'bottom-right'
    )

    mapRef.current = map

    const handleLoad = () => {
      setReady(true)
      setFailed(false)
    }

    const handleError = (event: unknown) => {
      if (!map.isStyleLoaded()) {
        setFailed(true)
      }
      console.error('Map error:', event)
    }

    map.on('load', handleLoad)
    map.on('error', handleError)

    return () => {
      map.off('load', handleLoad)
      map.off('error', handleError)
      map.remove()
      mapRef.current = null
      setReady(false)
    }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (!map) return

    map.jumpTo({ center, zoom })
  }, [center, zoom])

  useEffect(() => {
    const map = mapRef.current
    if (!map || themeRef.current === theme) return

    themeRef.current = theme
    map.setStyle(theme === 'dark' ? DARK_STYLE : LIGHT_STYLE)
  }, [theme])

  useEffect(() => {
    const map = mapRef.current
    const container = containerRef.current
    if (!map || !container) return

    const observer = new ResizeObserver(() => {
      map.resize()
    })

    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  const handleRecenter = () => {
    mapRef.current?.easeTo({
      center: initialRef.current.center,
      zoom: initialRef.current.zoom,
      pitch: initialRef.current.pitch,
      bearing: 0,
      duration: 700,
    })
  }

  return (
    <div
      className={['airport-map', className || ''].filter(Boolean).join(' ')}
    >
      <div ref={containerRef} className="airport-map__canvas" />

      {!ready && (
        <div className="airport-map__status" role="status">
          {failed ? (
            <>
              <span className="material-symbols-outlined" aria-hidden="true">
                map
              </span>
              <span>No se pudo cargar el mapa. Revisa la conexión.</span>
            </>
          ) : (
            <>
              <span className="map-spinner" aria-hidden="true" />
              <span>Cargando mapa…</span>
            </>
          )}
        </div>
      )}

      <MapControl
        onZoomIn={() => mapRef.current?.zoomIn({ duration: 300 })}
        onZoomOut={() => mapRef.current?.zoomOut({ duration: 300 })}
        onRecenter={handleRecenter}
      />
    </div>
  )
}
