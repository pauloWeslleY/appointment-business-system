import { getRouteApi } from '@tanstack/react-router'

import { useAppSession } from '@/features/authentication/hooks/use-app-session'

import { useFinancialSearch } from './use-financial-search'

const dashboardSlugRoute = getRouteApi('/_app/_authenticated/dashboard/$slug')

export function useFinancialPage() {
  const { establishment } = dashboardSlugRoute.useLoaderData()
  const { data: session } = useAppSession()
  const [
    {
      from: selectedPeriodStart,
      to: selectedPeriodEnd,
      services: selectedServiceIds,
      professionals: selectedProfessionalIds,
    },
    setFinancialSearch,
  ] = useFinancialSearch()

  const financialScopeKey = [
    session?.user.id,
    session?.session.activeOrganizationId,
    establishment.id,
  ].join(':')

  const hasSelectedPeriod = Boolean(selectedPeriodStart || selectedPeriodEnd)
  const hasSelectedServices = selectedServiceIds.length > 0
  const hasSelectedProfessionals = selectedProfessionalIds.length > 0
  const hasActiveFinancialFilters =
    hasSelectedPeriod || hasSelectedServices || hasSelectedProfessionals

  const clearFinancialFilters = () => {
    void setFinancialSearch(null)
  }

  return {
    financialScopeKey,
    hasActiveFinancialFilters,
    clearFinancialFilters,
  }
}
