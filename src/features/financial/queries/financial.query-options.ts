import {
  keepPreviousData,
  queryOptions,
  skipToken,
} from '@tanstack/react-query'

import {
  getFinancialOverviewService,
  getFinancialRevenueByProfessionalService,
  getFinancialRevenueByServiceService,
  getFinancialRevenueEvolutionService,
} from '../services/financial.service'
import type { FinancialQueryScope } from '../types/financial-query-scope.type'
import { financialQueryKeys } from './financial.query-key'

function hasFinancialQueryContext(financialQueryScope: FinancialQueryScope) {
  const hasUser = Boolean(financialQueryScope.userId)
  const hasOrganization = Boolean(financialQueryScope.organizationId)
  const hasEstablishment = Boolean(
    financialQueryScope.financialQuery.establishmentId,
  )

  return hasUser && hasOrganization && hasEstablishment
}

export function financialOverviewQueryOptions(
  financialQueryScope: FinancialQueryScope,
) {
  const canFetchFinancialOverview =
    hasFinancialQueryContext(financialQueryScope)

  return queryOptions({
    queryKey: financialQueryKeys.overview(financialQueryScope),
    queryFn: canFetchFinancialOverview
      ? ({ signal }) =>
          getFinancialOverviewService(
            financialQueryScope.financialQuery,
            signal,
          )
      : skipToken,
    placeholderData: keepPreviousData,
  })
}

export function financialRevenueEvolutionQueryOptions(
  financialQueryScope: FinancialQueryScope,
) {
  const canFetchFinancialRevenueEvolution =
    hasFinancialQueryContext(financialQueryScope)

  return queryOptions({
    queryKey: financialQueryKeys.revenueEvolution(financialQueryScope),
    queryFn: canFetchFinancialRevenueEvolution
      ? ({ signal }) =>
          getFinancialRevenueEvolutionService(
            financialQueryScope.financialQuery,
            signal,
          )
      : skipToken,
    placeholderData: keepPreviousData,
  })
}

export function financialRevenueByServiceQueryOptions(
  financialQueryScope: FinancialQueryScope,
) {
  const canFetchFinancialRevenueByService =
    hasFinancialQueryContext(financialQueryScope)

  return queryOptions({
    queryKey: financialQueryKeys.revenueByService(financialQueryScope),
    queryFn: canFetchFinancialRevenueByService
      ? ({ signal }) =>
          getFinancialRevenueByServiceService(
            financialQueryScope.financialQuery,
            signal,
          )
      : skipToken,
    placeholderData: keepPreviousData,
  })
}

export function financialRevenueByProfessionalQueryOptions(
  financialQueryScope: FinancialQueryScope,
  isProfessionalRankingAvailable: boolean,
) {
  const canFetchFinancialRevenueByProfessional =
    hasFinancialQueryContext(financialQueryScope) &&
    isProfessionalRankingAvailable

  return queryOptions({
    queryKey: financialQueryKeys.revenueByProfessional(financialQueryScope),
    queryFn: canFetchFinancialRevenueByProfessional
      ? ({ signal }) =>
          getFinancialRevenueByProfessionalService(
            financialQueryScope.financialQuery,
            signal,
          )
      : skipToken,
    placeholderData: keepPreviousData,
  })
}
