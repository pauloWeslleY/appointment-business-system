import { useQuery } from '@tanstack/react-query'

import { financialOverviewQueryOptions } from '../queries/financial.query-options'
import { useFinancialQueryScope } from './use-financial-query-scope'

export function useFinancialOverview() {
  const financialQueryScope = useFinancialQueryScope()
  const {
    data: financialOverview,
    error: financialOverviewError,
    isPending: isLoadingFinancialOverview,
    isPlaceholderData: isRefreshingFinancialOverview,
    refetch: refetchFinancialOverview,
  } = useQuery(financialOverviewQueryOptions(financialQueryScope))

  const isProfessionalRankingAvailable =
    financialOverview?.professionalRankingAvailable ?? false

  const retryFinancialOverview = () => {
    void refetchFinancialOverview()
  }

  return {
    financialOverview,
    financialOverviewError,
    isLoadingFinancialOverview,
    isRefreshingFinancialOverview,
    isProfessionalRankingAvailable,
    retryFinancialOverview,
  }
}
