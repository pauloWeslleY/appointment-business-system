import {
  BriefcaseBusiness,
  CalendarIcon,
  ChevronLeftIcon,
  CircleHelp,
  Clock2Icon,
  HomeIcon,
  MapPinHouseIcon,
  Settings2,
  StarIcon,
  TagsIcon,
  UserCog,
  UsersRound,
  WalletIcon,
} from 'lucide-react'

import type { MenuNavigationItemProps } from '@/shared/types/menu-item.type'

export const loadBottomNavigationDashboardEstablishment: MenuNavigationItemProps[] =
  [
    {
      icon: CalendarIcon,
      label: 'Agenda',
      path: '/dashboard/$slug/appointment',
    },
    {
      icon: UsersRound,
      label: 'Clientes',
      path: '/dashboard/$slug/customers',
    },
  ]

export const loadMenuDashboardEstablishment: MenuNavigationItemProps[] = [
  {
    type: 'header',
    label: 'Menu',
    path: undefined,
  },
  {
    icon: HomeIcon,
    label: 'Dashsboard',
    path: '/dashboard/$slug/overview',
  },
  {
    icon: WalletIcon,
    label: 'Financeiro',
    path: '/dashboard/$slug/financial',
  },
  {
    icon: BriefcaseBusiness,
    label: 'Serviços',
    path: '/dashboard/$slug/services',
  },
  {
    icon: TagsIcon,
    label: 'Categorias',
    path: '/dashboard/$slug/categories',
  },
  {
    icon: CalendarIcon,
    label: 'Agendamentos',
    path: '/dashboard/$slug/appointment',
  },
  {
    icon: StarIcon,
    label: 'Avaliações',
    path: '/dashboard/$slug/reviews',
  },
  {
    icon: UserCog,
    label: 'Profissionais',
    path: '/dashboard/$slug/professionals',
  },
  {
    icon: MapPinHouseIcon,
    label: 'Endereço',
    path: '/dashboard/$slug/address',
  },
  {
    icon: UsersRound,
    label: 'Clientes',
    path: '/dashboard/$slug/customers',
  },
  {
    icon: Clock2Icon,
    label: 'Horários',
    path: '/dashboard/$slug/opening-hours',
  },
  {
    icon: Settings2,
    label: 'Configurações',
    path: '/dashboard/$slug/config',
  },
  {
    icon: CircleHelp,
    label: 'Dúvidas frequentes',
    path: '/help',
  },
  {
    icon: ChevronLeftIcon,
    label: 'Voltar',
    path: '/establishment',
  },
]
