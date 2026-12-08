import React from 'react'
import { Badge } from '../atoms/badge'
import { Icon } from '../atoms/icon'
import { InformationRow } from '../molecules/information-row'
import { SCEL_AIRPORT } from '../../data/airport'

interface KpiCardProps {
  icon: string
  value: string
  label: string
  detail: string
  detailIcon: string
}

const KpiCard: React.FC<KpiCardProps> = ({
  icon,
  value,
  label,
  detail,
  detailIcon,
}) => (
  <article className="kpi-card">
    <div className="kpi-card__top">
      <span className="kpi-card__icon" aria-hidden="true">
        <Icon name={icon} filled />
      </span>
      <span className="kpi-card__trend">
        <Icon name={detailIcon} />
        <span>{detail}</span>
      </span>
    </div>
    <div>
      <p className="kpi-card__value">{value}</p>
      <p className="kpi-card__label">{label}</p>
    </div>
  </article>
)

const ACTIVITY = [
  {
    id: 'activity-1',
    icon: 'flight_land',
    title: 'LAN533 · Aproximación a pista 17L',
    detail: 'Descenso a 2 400 ft · velocidad 180 kt',
    time: '14:32',
  },
  {
    id: 'activity-2',
    icon: 'airport_shuttle',
    title: 'Sky 102 · Rodaje hacia plataforma',
    detail: 'Remolcador asignado en puerta 12',
    time: '14:28',
  },
  {
    id: 'activity-3',
    icon: 'flight_takeoff',
    title: 'AA957 · Salida demorada',
    detail: 'Nueva estimación de salida 15:10',
    time: '14:24',
  },
  {
    id: 'activity-4',
    icon: 'radar',
    title: 'CC-BAA · En ruta a Buenos Aires',
    detail: 'Altitud 32 000 ft · rumbo 105°',
    time: '14:20',
  },
]

interface DashboardTemplateProps {
  className?: string
}

export const DashboardTemplate: React.FC<DashboardTemplateProps> = ({
  className,
}) => {
  return (
    <main className={['page', className || ''].filter(Boolean).join(' ')}>
      <header className="page-header">
        <div>
          <p className="page-header__eyebrow">Centro de operaciones</p>
          <h1 className="page-header__title">Panel operacional</h1>
          <p className="page-header__subtitle">
            Estado general del Aeropuerto Internacional Arturo Merino Benítez y
            de sus operaciones en curso.
          </p>
        </div>
        <div className="page-header__actions">
          <Badge variant="outline" pill>
            Datos de demostración
          </Badge>
        </div>
      </header>

      <section className="kpi-grid" aria-label="Indicadores operacionales">
        <KpiCard
          icon="radar"
          value="12"
          label="Aeronaves en seguimiento"
          detail="+3 última hora"
          detailIcon="trending_up"
        />
        <KpiCard
          icon="flight_takeoff"
          value="5"
          label="Vuelos activos"
          detail="2 en aproximación"
          detailIcon="flight_land"
        />
        <KpiCard
          icon="airline_seat_flat"
          value="28"
          label="Puertas disponibles"
          detail="18 ocupadas"
          detailIcon="meeting_room"
        />
        <KpiCard
          icon="schedule"
          value="98 %"
          label="Puntualidad del día"
          detail="+2 % vs. ayer"
          detailIcon="arrow_upward"
        />
      </section>

      <div className="content-grid">
        <section className="panel" aria-labelledby="dashboard-runways">
          <div className="section-title">
            <h2 className="md-title-medium" id="dashboard-runways">
              Pistas operativas
            </h2>
            <span className="section-title__meta">
              {SCEL_AIRPORT.runways.length} configuraciones
            </span>
          </div>

          <div className="runway-grid">
            {SCEL_AIRPORT.runways.map((runway) => (
              <article className="runway-card" key={runway.name}>
                <div className="runway-card__top">
                  <span className="runway-card__name">{runway.name}</span>
                  <Badge variant="success" pill>
                    Activa
                  </Badge>
                </div>
                <div className="runway-card__meta">
                  <Icon name="straighten" />
                  <span>
                    {runway.length.toLocaleString('es-CL')} m × {runway.width} m
                  </span>
                </div>
                <div className="runway-card__meta">
                  <Icon name="speed" />
                  <span>Operación mixta · despegue y aterrizaje</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="panel" aria-labelledby="dashboard-airport">
          <div className="section-title">
            <h2 className="md-title-medium" id="dashboard-airport">
              Resumen del aeropuerto
            </h2>
            <Badge variant="primary" pill>
              {SCEL_AIRPORT.icao}
            </Badge>
          </div>

          <div className="info-grid">
            <InformationRow label="Código IATA" value={SCEL_AIRPORT.iata} mono />
            <InformationRow
              label="Elevación"
              value={`${SCEL_AIRPORT.elevation.toLocaleString('es-CL')} ft`}
              mono
            />
            <InformationRow
              label="Posiciones"
              value={SCEL_AIRPORT.stands}
              mono
            />
            <InformationRow
              label="Zona horaria"
              value="America/Santiago"
              mono
            />
          </div>

          <hr className="divider" style={{ margin: '20px 0 16px' }} />

          <div className="row row--between">
            <span className="md-body-small text-muted">
              Condiciones reportadas por la torre de control
            </span>
            <Badge variant="success" pill>
              VMC
            </Badge>
          </div>
        </section>
      </div>

      <section className="panel" aria-labelledby="dashboard-activity">
        <div className="section-title">
          <h2 className="md-title-medium" id="dashboard-activity">
            Actividad reciente
          </h2>
          <span className="section-title__meta">Últimos 20 minutos</span>
        </div>

        <div className="md-list">
          {ACTIVITY.map((item) => (
            <div className="md-list-row" key={item.id}>
              <span className="md-list-row__icon" aria-hidden="true">
                <Icon name={item.icon} />
              </span>
              <span className="md-list-row__content">
                <span className="md-list-row__title">{item.title}</span>
                <span className="md-list-row__subtitle">{item.detail}</span>
              </span>
              <span className="md-body-small text-muted">{item.time}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
