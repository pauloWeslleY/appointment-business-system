import { type NavigateOptions } from '@tanstack/react-router'
import { type ElementType } from 'react'

export interface MenuNavigationItemProps {
  readonly icon?: ElementType
  readonly label: string
  readonly path: NavigateOptions['to']
  readonly type?: 'header' | 'link'
}

export interface SidebarNavigation {
  readonly menu: MenuNavigationItemProps[]
  readonly shortcuts: MenuNavigationItemProps[]
  readonly activePath: (path?: string) => boolean
  readonly onNavigate: (path?: string) => void
}
