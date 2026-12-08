import { useEffect, useState } from 'react'
import { Provider } from 'react-redux'

import { store } from './app/store'
import { APP_SECTIONS, type SectionId } from './navigation/sections'
import { AppThemeProvider } from './theme/ThemeProvider'
import { AppShell } from './components/organisms/app-shell'

import { AirTrafficPage } from './components/pages/air-traffic-page'
import { AirportInformationPage } from './components/pages/airport-information-page'
import { DashboardPage } from './components/pages/dashboard-page'
import { FlightsPage } from './components/pages/flights-page'
import { GroundOperationsPage } from './components/pages/ground-operations-page'

import './index.css'
import 'maplibre-gl/dist/maplibre-gl.css'

const renderSection = (section: SectionId) => {
  switch (section) {
    case 'dashboard':
      return <DashboardPage />
    case 'air-traffic':
      return <AirTrafficPage />
    case 'ground-operations':
      return <GroundOperationsPage />
    case 'flights':
      return <FlightsPage />
    case 'airport-information':
      return <AirportInformationPage />
    default:
      return <AirTrafficPage />
  }
}

function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('air-traffic')

  useEffect(() => {
    const section = APP_SECTIONS.find((item) => item.id === activeSection)
    document.title = section
      ? `${section.label} · AirControl SCL`
      : 'AirControl SCL'
  }, [activeSection])

  return (
    <Provider store={store}>
      <AppThemeProvider>
        <AppShell activeSection={activeSection} onNavigate={setActiveSection}>
          {renderSection(activeSection)}
        </AppShell>
      </AppThemeProvider>
    </Provider>
  )
}

export default App
