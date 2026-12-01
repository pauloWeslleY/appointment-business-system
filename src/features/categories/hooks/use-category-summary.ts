import type { CategoryListItemApiResponse } from '../types/category-api.type'
import { resolveCategoryColorPalette } from '../types/category-color.type'
import {
  CategoryStatus,
  CategoryVisibility,
  resolveCategoryStatusColorPalette,
  resolveCategoryStatusLabel,
  resolveCategoryVisibilityLabel,
} from '../types/category-status.type'
import {
  formatCategoryDurationRange,
  formatCategoryDurationRangeInMinutes,
  formatCategoryPriceRange,
  formatCategoryPriceRangeInReais,
  formatCategoryServicesCount,
  formatCategoryServicesUnit,
} from '../utils/format-category-services-summary'

export function useCategorySummary(category: CategoryListItemApiResponse) {
  const isCategoryActive = category.status === CategoryStatus.ACTIVE
  const isCategoryHidden = category.isVisible === CategoryVisibility.HIDDEN
  const categoryColorPalette = resolveCategoryColorPalette(category.color)
  const categoryStatusLabel = resolveCategoryStatusLabel(category.status)
  const categoryStatusColorPalette = resolveCategoryStatusColorPalette(
    category.status,
  )
  const categoryVisibilityLabel = resolveCategoryVisibilityLabel(
    category.isVisible,
  )
  const categoryStatusDescription = isCategoryHidden
    ? `${categoryStatusLabel} · ${categoryVisibilityLabel}`
    : categoryStatusLabel
  const categoryServicesCountLabel = formatCategoryServicesCount(
    category.totalServices,
  )
  const categoryDurationRangeLabel = formatCategoryDurationRange(category)
  const categoryPriceRangeLabel = formatCategoryPriceRange(category)

  const categoryCardStats = [
    {
      key: 'services',
      value: String(category.totalServices),
      label: formatCategoryServicesUnit(category.totalServices),
    },
    {
      key: 'duration',
      value: formatCategoryDurationRangeInMinutes(category),
      label: 'minutos',
    },
    {
      key: 'price',
      value: formatCategoryPriceRangeInReais(category),
      label: 'preço',
    },
  ]

  return {
    isCategoryActive,
    categoryColorPalette,
    categoryStatusLabel,
    categoryStatusColorPalette,
    categoryStatusDescription,
    categoryServicesCountLabel,
    categoryDurationRangeLabel,
    categoryPriceRangeLabel,
    categoryCardStats,
  }
}
