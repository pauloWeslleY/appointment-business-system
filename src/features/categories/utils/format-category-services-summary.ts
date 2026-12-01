import { formattedDurationInMinutesService } from '@/features/service-establishment/utils/formatted-duration-in-minutes-service'
import { formatCurrencyInCents } from '@/shared/utils/formatted-price'

import type { CategoryListItemApiResponse } from '../types/category-api.type'

type CategoryServicesSummary = Pick<
  CategoryListItemApiResponse,
  | 'totalServices'
  | 'minDurationInMinutes'
  | 'maxDurationInMinutes'
  | 'minPriceInCents'
  | 'maxPriceInCents'
>

function formatCategoryRange(
  minimumValue: number | null,
  maximumValue: number | null,
  formatRangeValue: (rangeValue: number) => string,
) {
  if (minimumValue === null || maximumValue === null) {
    return '—'
  }

  if (minimumValue === maximumValue) {
    return formatRangeValue(minimumValue)
  }

  return `${formatRangeValue(minimumValue)}–${formatRangeValue(maximumValue)}`
}

function formatPriceInReais(priceInCents: number) {
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(priceInCents / 100)
}

function formatDurationInMinutes(durationInMinutes: number) {
  return String(durationInMinutes)
}

export function formatCategoryServicesUnit(totalServices: number) {
  if (totalServices === 1) {
    return 'serviço'
  }

  return 'serviços'
}

export function formatCategoryDurationRangeInMinutes(
  categoryServicesSummary: CategoryServicesSummary,
) {
  return formatCategoryRange(
    categoryServicesSummary.minDurationInMinutes,
    categoryServicesSummary.maxDurationInMinutes,
    formatDurationInMinutes,
  )
}

export function formatCategoryPriceRangeInReais(
  categoryServicesSummary: CategoryServicesSummary,
) {
  const categoryPriceRange = formatCategoryRange(
    categoryServicesSummary.minPriceInCents,
    categoryServicesSummary.maxPriceInCents,
    formatPriceInReais,
  )
  const hasCategoryPriceRange = categoryServicesSummary.minPriceInCents !== null

  if (!hasCategoryPriceRange) {
    return categoryPriceRange
  }

  return `R$ ${categoryPriceRange}`
}

export function formatCategoryServicesCount(totalServices: number) {
  if (totalServices === 1) {
    return '1 serviço'
  }

  return `${totalServices} serviços`
}

export function formatCategoryDurationRange(
  categoryServicesSummary: CategoryServicesSummary,
) {
  return formatCategoryRange(
    categoryServicesSummary.minDurationInMinutes,
    categoryServicesSummary.maxDurationInMinutes,
    formattedDurationInMinutesService,
  )
}

export function formatCategoryPriceRange(
  categoryServicesSummary: CategoryServicesSummary,
) {
  return formatCategoryRange(
    categoryServicesSummary.minPriceInCents,
    categoryServicesSummary.maxPriceInCents,
    formatCurrencyInCents,
  )
}
