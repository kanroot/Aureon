import React from 'react'
import { Icon } from '../atoms/icon'
import { APP_SECTIONS, type SectionId } from '../../navigation/sections'

interface PrimaryTabsProps {
  activeSection: SectionId
  onNavigate: (section: SectionId) => void
}

export const PrimaryTabs: React.FC<PrimaryTabsProps> = ({
  activeSection,
  onNavigate,
}) => {
  return (
    <nav className="primary-tabs" aria-label="Navegación principal">
      {APP_SECTIONS.map((section) => {
        const active = section.id === activeSection

        return (
          <button
            key={section.id}
            type="button"
            className={`primary-tab ${active ? 'is-active' : ''}`}
            aria-current={active ? 'page' : undefined}
            onClick={() => onNavigate(section.id)}
          >
            <Icon name={section.icon} filled={active} />
            <span>{section.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
