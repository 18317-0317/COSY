import { GearSix, House, MagnifyingGlass, type Icon, Tray } from '@phosphor-icons/react'

export type NavigationItem = { id: string; label: string }
type BottomNavigationProps = { activeItem: string; items: NavigationItem[]; onNavigate: (id: string) => void }
const iconById: Record<string, Icon> = { home: House, projects: Tray, explore: MagnifyingGlass, settings: GearSix }

export function BottomNavigation({ activeItem, items, onNavigate }: BottomNavigationProps) {
  return <nav className="bottom-navigation" aria-label="Main navigation">
    {items.map((item) => {
      const Icon = iconById[item.id]
      const isActive = activeItem === item.id
      return <button className={`navigation-item${isActive ? ' navigation-item--active' : ''}`} type="button" key={item.id} aria-current={isActive ? 'page' : undefined} onClick={() => onNavigate(item.id)}>
        <span className="navigation-icon" aria-hidden="true"><Icon size={21} weight="regular" /></span><span>{item.label}</span>
      </button>
    })}
  </nav>
}
