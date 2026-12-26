import { useQuery } from '@tanstack/react-query'

import { financialRevenueEvolutionQueryOptions } from '../queries/financial.query-options'
import { useFinancialQueryScope } from './use-financial-query-scope'

export function useFinancialRevenueEvolution() {
  const financialQueryScope = useFinancialQueryScope()
  const {
    data: financialRevenueEvolution,
    error: financialRevenueEvolutionError,
    isPending: isLoadingFinancialRevenueEvolution,
    isPlaceholderData: isRefreshingFinancialRevenueEvolution,
    refetch: refetchFinancialRevenueEvolution,
  } = useQuery(financialRevenueEvolutionQueryOptions(financialQueryScope))

  const hasFinancialRevenueEvolution =
    financialRevenueEvolution?.series.some(
      (revenueBucket) => revenueBucket.concludedCount > 0,
    ) ?? false

  const retryFinancialRevenueEvolution = () => {
    void refetchFinancialRevenueEvolution()
  }

  return {
    financialRevenueEvolution,
    financialRevenueEvolutionError,
    isLoadingFinancialRevenueEvolution,
    isRefreshingFinancialRevenueEvolution,
    hasFinancialRevenueEvolution,
    retryFinancialRevenueEvolution,
  }
}
