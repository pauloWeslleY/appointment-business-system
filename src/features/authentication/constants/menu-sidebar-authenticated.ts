import {
  Building2,
  CircleHelp,
  Cog,
  Store,
  UserCog,
  UsersRound,
} from 'lucide-react'

import type { MenuNavigationItemProps } from '@/shared/types/menu-item.type'

export const loadMenuSidebarAuthenticated: MenuNavigationItemProps[] = [
  {
    type: 'header',
    label: 'Menu',
    path: undefined,
  },
  {
    icon: Store,
    label: 'Estabelecimentos',
    path: '/establishment',
  },
  {
    icon: Building2,
    label: 'Perfil empresarial',
    path: '/organization',
  },
  {
    icon: UsersRound,
    label: 'Equipe e acessos',
    path: '/team-management',
  },
  {
    icon: UserCog,
    label: 'Conta',
    path: '/account',
  },
  {
    icon: Cog,
    label: 'Configurações',
    path: '/settings',
  },
  {
    icon: CircleHelp,
    label: 'Dúvidas frequentes',
    path: '/help',
  },
]

export const loadBottomNavigationSidebarAuthenticated: MenuNavigationItemProps[] =
  [
    {
      icon: Store,
      label: 'Estabelecimentos',
      path: '/establishment',
    },
    {
      icon: UsersRound,
      label: 'Equipe',
      path: '/team-management',
    },
  ]
