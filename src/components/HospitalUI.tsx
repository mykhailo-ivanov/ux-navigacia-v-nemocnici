import type { ReactNode } from 'react'

export type IconName =
  | 'arrow'
  | 'back'
  | 'building'
  | 'check'
  | 'elevator'
  | 'help'
  | 'location'
  | 'menu'
  | 'route'
  | 'search'
  | 'stairs'
  | 'warning'
  | 'wheelchair'

export function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }

  const paths: Record<IconName, ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m14 7 5 5-5 5" /></>,
    back: <><path d="M19 12H5" /><path d="m10 17-5-5 5-5" /></>,
    building: <><path d="M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16" /><path d="M9 21v-4h6v4M8 8h2m4 0h2m-8 4h2m4 0h2M3 21h18" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    elevator: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M12 7v10M8 10l4-3 4 3M9 17l3 2 3-2" /></>,
    help: <><circle cx="12" cy="12" r="9" /><path d="M9.8 9a2.4 2.4 0 1 1 3.6 2.1c-.9.5-1.4 1-1.4 2.2M12 17h.01" /></>,
    location: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    route: <><circle cx="6" cy="18" r="2" /><circle cx="18" cy="6" r="2" /><path d="M8 18h3a3 3 0 0 0 3-3V9a3 3 0 0 1 3-3" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    stairs: <path d="M4 19h4v-4h4v-4h4V7h4" />,
    warning: <><path d="M10.3 3.7 2.6 17a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 3.7a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4M12 17h.01" /></>,
    wheelchair: <><circle cx="11" cy="4.5" r="1.8" /><path d="M10 8v5h5l3 5M10 10H7a5 5 0 1 0 7 6M11 13l3-4" /></>,
  }

  return <svg {...common}>{paths[name]}</svg>
}

export function Button({
  children,
  onClick,
  variant = 'primary',
  icon,
  type = 'button',
}: {
  children: ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'danger' | 'text'
  icon?: IconName
  type?: 'button' | 'submit'
}) {
  return (
    <button type={type} className={`button button--${variant}`} onClick={onClick}>
      <span>{children}</span>
      {icon && <Icon name={icon} size={20} />}
    </button>
  )
}

export function InfoRow({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  return (
    <div className="info-row">
      <span className="info-row__icon"><Icon name={icon} size={22} /></span>
      <span><small>{label}</small><strong>{value}</strong></span>
    </div>
  )
}

export function RouteDiagram({ detour = false }: { detour?: boolean }) {
  return (
    <div className="route-map" role="img" aria-label={detour ? 'Mapa obchádzky cez chodbu C' : 'Mapa trasy k výťahu B'}>
      <div className="route-map__grid" />
      <span className="map-label map-label--start">Vstup</span>
      <span className={`map-line ${detour ? 'map-line--detour' : ''}`} />
      {detour && <><span className="map-corner" /><span className="map-label map-label--corridor">Chodba C</span></>}
      <span className="map-pin map-pin--start"><Icon name="location" size={24} /></span>
      <span className="map-pin map-pin--end"><Icon name="building" size={24} /></span>
      {!detour && <span className="map-elevator"><Icon name="elevator" size={27} /></span>}
      <span className="map-label map-label--end">Kardiológia</span>
    </div>
  )
}

export function Progress({ current, total }: { current: number; total: number }) {
  return (
    <div className="progress-wrap">
      <div className="progress-copy"><span>Priebeh trasy</span><strong>{current} / {total}</strong></div>
      <div
        className="progress"
        role="progressbar"
        aria-label="Priebeh trasy"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={current}
      >
        <span style={{ width: `${(current / total) * 100}%` }} />
      </div>
    </div>
  )
}

export function StepCard({ number, children, active = false }: { number: number; children: ReactNode; active?: boolean }) {
  return (
    <div className={`step-card ${active ? 'step-card--active' : ''}`}>
      <span className="step-card__number">{number}</span>
      <div>{children}</div>
    </div>
  )
}
