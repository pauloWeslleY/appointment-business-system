import { useQuery } from '@tanstack/react-query'

import { financialRevenueByProfessionalQueryOptions } from '../queries/financial.query-options'
import type { FinancialRevenueRankingRow } from '../types/financial-revenue-ranking-row.type'
import { useFinancialOverview } from './use-financial-overview'
import { useFinancialQueryScope } from './use-financial-query-scope'

const UNASSIGNED_PROFESSIONAL_ROW_ID = 'unassigned-professional'
const UNASSIGNED_PROFESSIONAL_NAME = 'Sem profissional atribuído'

export function useFinancialRevenueByProfessional() {
  const financialQueryScope = useFinancialQueryScope()
  const { isProfessionalRankingAvailable } = useFinancialOverview()
  const {
    data: financialRevenueByProfessional,
    error: financialRevenueByProfessionalError,
    isPending: isLoadingFinancialRevenueByProfessional,
    isPlaceholderData: isRefreshingFinancialRevenueByProfessional,
    refetch: refetchFinancialRevenueByProfessional,
  } = useQuery(
    financialRevenueByProfessionalQueryOptions(
      financialQueryScope,
      isProfessionalRankingAvailable,
    ),
  )

  const professionalRevenueRankingRows: FinancialRevenueRankingRow[] = (
    financialRevenueByProfessional?.professionals ?? []
  ).map((professionalRevenue) => ({
    rankingRowId:
      professionalRevenue.professionalId ?? UNASSIGNED_PROFESSIONAL_ROW_ID,
    name: professionalRevenue.name ?? UNASSIGNED_PROFESSIONAL_NAME,
    revenue: professionalRevenue.revenue,
    concludedCount: professionalRevenue.concludedCount,
    averageTicket: professionalRevenue.averageTicket,
    share: professionalRevenue.share,
  }))
  const hasProfessionalRevenueRankingRows =
    professionalRevenueRankingRows.length > 0

  const retryFinancialRevenueByProfessional = () => {
    void refetchFinancialRevenueByProfessional()
  }

  return {
    professionalRevenueRankingRows,
    financialRevenueByProfessionalError,
    isLoadingFinancialRevenueByProfessional,
    isRefreshingFinancialRevenueByProfessional,
    isProfessionalRankingAvailable,
    hasProfessionalRevenueRankingRows,
    retryFinancialRevenueByProfessional,
  }
}
