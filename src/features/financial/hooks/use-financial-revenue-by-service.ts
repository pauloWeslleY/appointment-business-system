import { useQuery } from '@tanstack/react-query'

import { financialRevenueByServiceQueryOptions } from '../queries/financial.query-options'
import type { FinancialRevenueRankingRow } from '../types/financial-revenue-ranking-row.type'
import { useFinancialQueryScope } from './use-financial-query-scope'

export function useFinancialRevenueByService() {
  const financialQueryScope = useFinancialQueryScope()
  const {
    data: financialRevenueByService,
    error: financialRevenueByServiceError,
    isPending: isLoadingFinancialRevenueByService,
    isPlaceholderData: isRefreshingFinancialRevenueByService,
    refetch: refetchFinancialRevenueByService,
  } = useQuery(financialRevenueByServiceQueryOptions(financialQueryScope))

  const serviceRevenueRankingRows: FinancialRevenueRankingRow[] = (
    financialRevenueByService?.services ?? []
  ).map((serviceRevenue) => ({
    rankingRowId: serviceRevenue.serviceId,
    name: serviceRevenue.name,
    revenue: serviceRevenue.revenue,
    concludedCount: serviceRevenue.concludedCount,
    averageTicket: serviceRevenue.averageTicket,
    share: serviceRevenue.share,
  }))
  const hasServiceRevenueRankingRows = serviceRevenueRankingRows.length > 0

  const retryFinancialRevenueByService = () => {
    void refetchFinancialRevenueByService()
  }

  return {
    serviceRevenueRankingRows,
    financialRevenueByServiceError,
    isLoadingFinancialRevenueByService,
    isRefreshingFinancialRevenueByService,
    hasServiceRevenueRankingRows,
    retryFinancialRevenueByService,
  }
}
