import { getRouteApi } from '@tanstack/react-router'

import { useAppSession } from '@/features/authentication/hooks/use-app-session'

import type { FinancialQueryScope } from '../types/financial-query-scope.type'
import { useFinancialPeriodRange } from './use-financial-period-range'
import { useFinancialSearch } from './use-financial-search'

const dashboardSlugRoute = getRouteApi('/_app/_authenticated/dashboard/$slug')

export function useFinancialQueryScope(): FinancialQueryScope {
  const { establishment } = dashboardSlugRoute.useLoaderData()
  const { data: session } = useAppSession()
  const [
    { services: selectedServiceIds, professionals: selectedProfessionalIds },
  ] = useFinancialSearch()
  const financialPeriodRange = useFinancialPeriodRange()

  const financialQueryScope: FinancialQueryScope = {
    userId: session?.user.id,
    organizationId: session?.session.activeOrganizationId,
    financialQuery: {
      establishmentId: establishment.id,
      startDate: financialPeriodRange.from,
      endDate: financialPeriodRange.to,
      serviceIds: selectedServiceIds,
      professionalIds: selectedProfessionalIds,
    },
  }

  return financialQueryScope
}
