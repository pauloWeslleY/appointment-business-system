import { LayoutGrid, Table } from 'lucide-react'

import type { ViewModeToggleOption } from '@/components/layout/view-mode-toggle/view-mode-toggle.type'

import {
  CategoryViewMode,
  type CategoryViewModeType,
} from '../types/category-view-mode.type'

export const CATEGORY_VIEW_MODE_OPTIONS = [
  {
    value: CategoryViewMode.CARD,
    label: 'Cards',
    icon: LayoutGrid,
  },
  {
    value: CategoryViewMode.TABLE,
    label: 'Tabela',
    icon: Table,
  },
] satisfies ViewModeToggleOption<CategoryViewModeType>[]
