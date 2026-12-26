import { getRouteApi } from '@tanstack/react-router'

import { FinancialPeriodPreset } from '../types/financial-period-preset.type'
import type { FinancialPeriodRange } from '../types/financial-period-range.type'
import { financialPeriodPresetRange } from '../utils/financial-period-range'
import { useFinancialSearch } from './use-financial-search'

const dashboardSlugRoute = getRouteApi('/_app/_authenticated/dashboard/$slug')

export function useFinancialPeriodRange(): FinancialPeriodRange {
  const { establishment } = dashboardSlugRoute.useLoaderData()
  const [{ from, to }] = useFinancialSearch()
  const currentMonthRange = financialPeriodPresetRange(
    FinancialPeriodPreset.CURRENT_MONTH,
    establishment.timezone,
  )
  if (from && to) {
    return { from, to }
  }

  return currentMonthRange
}
