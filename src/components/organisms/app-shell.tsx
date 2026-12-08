import React, { useCallback, useState } from 'react'
import { AppBar } from './app-bar'
import { PrimaryTabs } from './primary-tabs'
import { AppDrawer } from './app-drawer'
import type { SectionId } from '../../navigation/sections'

interface AppShellProps {
  activeSection: SectionId
  onNavigate: (section: SectionId) => void
  children: React.ReactNode
}

export const AppShell: React.FC<AppShellProps> = ({
  activeSection,
  onNavigate,
  children,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false)

  const handleNavigate = useCallback(
    (section: SectionId) => {
      onNavigate(section)
      setDrawerOpen(false)
    },
    [onNavigate]
  )

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Saltar al contenido
      </a>

      <div className="app-chrome">
        <AppBar onOpenMenu={() => setDrawerOpen(true)} />
        <PrimaryTabs
          activeSection={activeSection}
          onNavigate={handleNavigate}
        />
      </div>

      <main className="app-main" id="main-content" tabIndex={-1}>
        {children}
      </main>

      <AppDrawer
        open={drawerOpen}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  )
}
