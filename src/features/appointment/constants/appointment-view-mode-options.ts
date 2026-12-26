import { LayoutGrid, List } from 'lucide-react'

import type { ViewModeToggleOption } from '@/components/layout/view-mode-toggle/view-mode-toggle.type'

import {
  AppointmentViewMode,
  type AppointmentViewModeType,
} from '../types/appointment-view-mode.type'

export const APPOINTMENT_VIEW_MODE_OPTIONS = [
  {
    value: AppointmentViewMode.LIST,
    label: 'Lista',
    icon: List,
  },
  {
    value: AppointmentViewMode.CARD,
    label: 'Cards',
    icon: LayoutGrid,
  },
] satisfies ViewModeToggleOption<AppointmentViewModeType>[]
