import React, { useEffect, useRef } from 'react'
import { Icon } from '../atoms/icon'
import { useAppTheme, type ThemeMode } from '../../theme/ThemeProvider'

interface SettingsDialogProps {
  open: boolean
  onClose: () => void
}

const THEME_OPTIONS: {
  mode: ThemeMode
  label: string
  description: string
  icon: string
}[] = [
  {
    mode: 'light',
    label: 'Claro',
    description: 'Interfaz luminosa',
    icon: 'light_mode',
  },
  {
    mode: 'dark',
    label: 'Oscuro',
    description: 'Interfaz para poca luz',
    icon: 'dark_mode',
  },
  {
    mode: 'system',
    label: 'Sistema',
    description: 'Sigue la preferencia del dispositivo',
    icon: 'brightness_auto',
  },
]

export const SettingsDialog: React.FC<SettingsDialogProps> = ({
  open,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const { mode, setMode } = useAppTheme()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  const handleBackdropClick = (
    event: React.MouseEvent<HTMLDialogElement>
  ) => {
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="md-dialog settings-dialog"
      aria-labelledby="settings-title"
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <div className="settings-dialog__surface">
        <header className="settings-dialog__header">
          <h2 className="settings-dialog__title" id="settings-title">
            Configuración
          </h2>
          <button
            type="button"
            className="md-icon-button"
            aria-label="Cerrar configuración"
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
        </header>

        <section className="settings-group" aria-labelledby="settings-theme">
          <span className="settings-group__label" id="settings-theme">
            Tema de la interfaz
          </span>
          {THEME_OPTIONS.map((option) => {
            const selected = mode === option.mode

            return (
              <button
                key={option.mode}
                type="button"
                className={`theme-option ${selected ? 'is-selected' : ''}`}
                aria-pressed={selected}
                onClick={() => setMode(option.mode)}
              >
                <Icon name={option.icon} filled={selected} />
                <span className="stack stack--sm">
                  <span>{option.label}</span>
                  <span className="md-body-small text-muted">
                    {option.description}
                  </span>
                </span>
                {selected && (
                  <Icon
                    name="check_circle"
                    filled
                    className="theme-option__check"
                  />
                )}
              </button>
            )
          })}
        </section>

        <section className="settings-group" aria-labelledby="settings-app">
          <span className="settings-group__label" id="settings-app">
            Aplicación
          </span>
          <div className="info-grid">
            <div className="info-field">
              <span className="info-field__label">Aeropuerto</span>
              <span className="info-field__value">SCEL · Santiago</span>
            </div>
            <div className="info-field">
              <span className="info-field__label">Zona horaria</span>
              <span className="info-field__value info-field__value--mono">
                America/Santiago
              </span>
            </div>
            <div className="info-field">
              <span className="info-field__label">Versión</span>
              <span className="info-field__value info-field__value--mono">
                1.0.0
              </span>
            </div>
          </div>
        </section>

        <footer className="settings-dialog__footer">
          <button
            type="button"
            className="md-button md-button--filled"
            onClick={onClose}
          >
            <Icon name="check" />
            <span>Listo</span>
          </button>
        </footer>
      </div>
    </dialog>
  )
}
