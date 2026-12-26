import { useChart } from '@chakra-ui/charts'
import { useMemo } from 'react'

import { formatCurrencyInCents } from '@/shared/utils/formatted-price'

import type { GetFinancialRevenueEvolutionApiResponse } from '../types/financial-api.type'
import { financialGranularityLabel } from '../types/financial-granularity.type'
import { formatFinancialBucket } from '../utils/format-financial-values'

export function useFinancialRevenueEvolutionChart(
  financialRevenueEvolution: GetFinancialRevenueEvolutionApiResponse,
) {
  const revenueEvolutionChartData = useMemo(
    () =>
      financialRevenueEvolution.series.map((revenueBucket) => ({
        bucketLabel: formatFinancialBucket(
          revenueBucket.bucketStart,
          financialRevenueEvolution.granularity,
        ),
        revenue: revenueBucket.revenue,
      })),
    [financialRevenueEvolution],
  )

  const revenueEvolutionChart = useChart({
    data: revenueEvolutionChartData,
    series: [
      {
        name: 'revenue',
        color: 'primary.solid',
        label: 'Faturamento realizado',
      },
    ],
  })

  const revenueEvolutionGranularityLabel =
    financialGranularityLabel[financialRevenueEvolution.granularity]

  const formatRevenueEvolutionValue = (revenueValue: unknown) =>
    formatCurrencyInCents(Number(revenueValue))

  return {
    revenueEvolutionChart,
    revenueEvolutionGranularityLabel,
    formatRevenueEvolutionValue,
  }
}
