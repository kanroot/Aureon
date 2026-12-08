import React, { useEffect, useState } from 'react'
import { Icon } from '../atoms/icon'
import { SettingsDialog } from './settings-dialog'
import { useAppTheme } from '../../theme/ThemeProvider'

interface AppBarProps {
  onOpenMenu: () => void
}

const timeFormatter = new Intl.DateTimeFormat('es-CL', {
  timeZone: 'America/Santiago',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

const formatChileTime = (date: Date): string => timeFormatter.format(date)

export const AppBar: React.FC<AppBarProps> = ({ onOpenMenu }) => {
  const { theme, toggle } = useAppTheme()
  const [time, setTime] = useState(() => formatChileTime(new Date()))
  const [settingsOpen, setSettingsOpen] = useState(false)

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTime(formatChileTime(new Date()))
    }, 30_000)

    return () => window.clearInterval(intervalId)
  }, [])

  const nextThemeLabel =
    theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'

  return (
    <header className="app-bar" role="banner">
      <div className="app-bar__leading">
        <button
          type="button"
          className="md-icon-button app-bar__menu"
          aria-label="Abrir menú de navegación"
          aria-haspopup="dialog"
          onClick={onOpenMenu}
        >
          <Icon name="menu" />
        </button>

        <div className="app-bar__brand">
          <div className="brand-mark" aria-hidden="true">
            <Icon name="flight" filled />
          </div>
          <div className="brand-text">
            <span className="brand-title">AirControl</span>
            <span className="brand-subtitle">SCEL · Santiago de Chile</span>
          </div>
        </div>
      </div>

      <div className="app-bar__actions">
        <span className="status-pill" role="status">
          <span className="status-pill__dot" aria-hidden="true" />
          <span className="status-pill__label">Operativo</span>
        </span>

        <div
          className="app-bar__clock"
          aria-label={`Hora local en Santiago: ${time}`}
        >
          <Icon name="schedule" />
          <span>{time}</span>
          <span className="app-bar__clock-zone" aria-hidden="true">
            SCL
          </span>
        </div>

        <button
          type="button"
          className="md-icon-button"
          aria-label={nextThemeLabel}
          aria-pressed={theme === 'dark'}
          onClick={toggle}
        >
          <Icon name={theme === 'dark' ? 'light_mode' : 'dark_mode'} />
        </button>

        <button
          type="button"
          className="md-icon-button"
          aria-label="Abrir configuración"
          aria-haspopup="dialog"
          onClick={() => setSettingsOpen(true)}
        >
          <Icon name="settings" />
        </button>
      </div>

      <SettingsDialog
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
    </header>
  )
}
