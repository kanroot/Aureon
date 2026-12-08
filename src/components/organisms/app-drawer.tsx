import React, { useEffect, useRef } from 'react'
import { Icon } from '../atoms/icon'
import { APP_SECTIONS, type SectionId } from '../../navigation/sections'

interface AppDrawerProps {
  open: boolean
  activeSection: SectionId
  onNavigate: (section: SectionId) => void
  onClose: () => void
}

export const AppDrawer: React.FC<AppDrawerProps> = ({
  open,
  activeSection,
  onNavigate,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null)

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
      className="app-drawer"
      aria-label="Menú de navegación"
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <div className="app-drawer__panel">
        <header className="app-drawer__header">
          <div className="brand-mark" aria-hidden="true">
            <Icon name="flight" filled />
          </div>
          <div className="app-drawer__brand">
            <span className="md-title-medium">AirControl</span>
            <span className="md-body-small text-muted">
              SCEL · Santiago de Chile
            </span>
          </div>
          <button
            type="button"
            className="md-icon-button"
            aria-label="Cerrar menú de navegación"
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
        </header>

        <nav className="app-drawer__nav" aria-label="Secciones">
          {APP_SECTIONS.map((section) => {
            const active = section.id === activeSection

            return (
              <button
                key={section.id}
                type="button"
                className={`app-drawer__item ${active ? 'is-active' : ''}`}
                aria-current={active ? 'page' : undefined}
                onClick={() => onNavigate(section.id)}
              >
                <Icon name={section.icon} filled={active} />
                <span>{section.label}</span>
              </button>
            )
          })}
        </nav>

        <footer className="app-drawer__footer">
          <span className="app-drawer__footer-meta">
            <Icon name="schedule" />
            Zona horaria: America/Santiago
          </span>
          <span className="app-drawer__footer-meta">
            <Icon name="verified" />
            Sistema operativo
          </span>
        </footer>
      </div>
    </dialog>
  )
}
