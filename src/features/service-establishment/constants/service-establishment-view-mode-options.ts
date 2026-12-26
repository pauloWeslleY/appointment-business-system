import { LayoutGrid, Table } from 'lucide-react'

import type { ViewModeToggleOption } from '@/components/layout/view-mode-toggle/view-mode-toggle.type'

import {
  ServiceEstablishmentViewMode,
  type ServiceEstablishmentViewModeType,
} from '../types/service-establishment-view-mode.type'

export const SERVICE_ESTABLISHMENT_VIEW_MODE_OPTIONS = [
  {
    value: ServiceEstablishmentViewMode.TABLE,
    label: 'Tabela',
    icon: Table,
  },
  {
    value: ServiceEstablishmentViewMode.CARD,
    label: 'Cards',
    icon: LayoutGrid,
  },
] satisfies ViewModeToggleOption<ServiceEstablishmentViewModeType>[]
