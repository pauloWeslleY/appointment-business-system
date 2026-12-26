import z from 'zod'

export const CategoryStatus = {
  ACTIVE: true,
  INACTIVE: false,
} as const

export const CategoryVisibility = {
  VISIBLE: true,
  HIDDEN: false,
} as const

export const CategoryStatusFilter = {
  ALL: 'all',
  ACTIVE: 'active',
  INACTIVE: 'inactive',
} as const

export const CATEGORY_STATUS_FILTERS = Object.values(CategoryStatusFilter)

export const CategoryStatusFilterSchema = z.enum(CategoryStatusFilter)

export type CategoryStatusFilterValue = z.infer<
  typeof CategoryStatusFilterSchema
>

export const categoryStatusFilterLabel: Record<
  CategoryStatusFilterValue,
  string
> = {
  [CategoryStatusFilter.ALL]: 'Todos',
  [CategoryStatusFilter.ACTIVE]: 'Ativos',
  [CategoryStatusFilter.INACTIVE]: 'Inativos',
}

export const categoryStatusFilterColorPalette: Record<
  CategoryStatusFilterValue,
  string
> = {
  [CategoryStatusFilter.ALL]: 'secondary',
  [CategoryStatusFilter.ACTIVE]: 'green',
  [CategoryStatusFilter.INACTIVE]: 'red',
}

export function resolveCategoryStatusFilter(
  categoryStatusFilter: CategoryStatusFilterValue,
): boolean | undefined {
  if (categoryStatusFilter === CategoryStatusFilter.ACTIVE) {
    return CategoryStatus.ACTIVE
  }

  if (categoryStatusFilter === CategoryStatusFilter.INACTIVE) {
    return CategoryStatus.INACTIVE
  }

  return undefined
}

export function resolveCategoryStatusLabel(categoryStatus: boolean) {
  if (categoryStatus === CategoryStatus.ACTIVE) {
    return 'Ativa'
  }

  return 'Inativa'
}

export function resolveCategoryStatusColorPalette(categoryStatus: boolean) {
  if (categoryStatus === CategoryStatus.ACTIVE) {
    return 'green'
  }

  return 'red'
}

export function resolveCategoryVisibilityLabel(categoryVisibility: boolean) {
  if (categoryVisibility === CategoryVisibility.VISIBLE) {
    return 'visível no agendamento'
  }

  return 'oculta no agendamento'
}
