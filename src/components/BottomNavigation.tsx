
import { renderToStaticMarkup } from 'react-dom/server'

import {
  House,
  MagnifyingGlass,
  FolderOpen,
} from '@phosphor-icons/react'

import {
  HomeIcon,
  Cog6ToothIcon,
} from '@heroicons/react/24/solid'

import { Folder, Settings } from 'lucide'

import { MorphIcon } from 'morphicons/react'
import { svgToIcon } from 'morphicons/adapters'

export type NavigationItem = {
  id: string
  label: string
}

type NavigationItemProps = {
  activeItem: string
  items: NavigationItem[]
  onNavigate: (id: string) => void
}

const phosphorToMorphIcon = (element: React.ReactElement) =>
  svgToIcon(renderToStaticMarkup(element))

const iconPairs = {
  home: {
    outline: phosphorToMorphIcon(<House size={24} weight="regular" />),
    filled: phosphorToMorphIcon(<HomeIcon />),
  },
  projects: {
    outline: Folder,
    filled: phosphorToMorphIcon(<FolderOpen size={24} weight="fill" />),
  },
  explore: {
    outline: phosphorToMorphIcon(
      <MagnifyingGlass size={24} weight="regular" />,
    ),
    filled: phosphorToMorphIcon(
      <MagnifyingGlass size={24} weight="fill" />,
    ),
  },
  settings: {
    outline: Settings,
    filled: phosphorToMorphIcon(<Cog6ToothIcon />),
  },
}

export function BottomNavigation({
  activeItem,
  items,
  onNavigate,
}: NavigationItemProps) {
  return (
    <nav className="bottom-navigation" aria-label="Main navigation">
      {items.map((item) => {
        const icons = iconPairs[item.id as keyof typeof iconPairs]
        const isActive = activeItem === item.id

        if (!icons) return null

        return (
          <button
            className={`navigation-item${isActive ? ' navigation-item--active' : ''}`}
            type="button"
            key={item.id}
            aria-current={isActive ? 'page' : undefined}
            onClick={() => onNavigate(item.id)}
          >
            <span className="navigation-icon" aria-hidden="true">
              <MorphIcon
                icon={isActive ? icons.filled : icons.outline}
                size={21}
                strokeWidth={2}
                spring="bouncy"
                reducedMotion="user"
              />
            </span>

            <span>{item.label}</span>
          </button>
        )
      })}
    </nav>
  )
}