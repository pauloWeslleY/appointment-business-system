import { useChart } from '@chakra-ui/charts'
import { parseAsStringLiteral, useQueryState } from 'nuqs'
import { useMemo } from 'react'

import { formatCurrencyInCents } from '@/shared/utils/formatted-price'

import type { GetFinancialRevenueEvolutionApiResponse } from '../types/financial-api.type'
import { financialIsoWeekdayLabel } from '../types/financial-iso-weekday.type'
import {
  FinancialWeekdayMetric,
  financialWeekdayMetricLabel,
  type FinancialWeekdayMetricType,
} from '../types/financial-weekday-metric.type'

export function useFinancialWeekdayRevenueChart(
  financialRevenueEvolution: GetFinancialRevenueEvolutionApiResponse,
) {
  // const [selectedWeekdayMetric, setSelectedWeekdayMetric] =
  //   useState<FinancialWeekdayMetricType>(FinancialWeekdayMetric.TOTAL)

  const [selectedWeekdayMetric, setSelectedWeekdayMetric] = useQueryState(
    'weekday_metric',
    parseAsStringLiteral(Object.values(FinancialWeekdayMetric))
      .withDefault(FinancialWeekdayMetric.TOTAL)
      .withOptions({ shallow: true }),
  )

  const isAverageWeekdayMetric =
    selectedWeekdayMetric === FinancialWeekdayMetric.AVERAGE

  const weekdayRevenueChartData = useMemo(
    () =>
      financialRevenueEvolution.weekdays.map((weekdayRevenue) => ({
        weekdayLabel: financialIsoWeekdayLabel[weekdayRevenue.weekday],
        revenue: isAverageWeekdayMetric
          ? (weekdayRevenue.averageRevenue ?? 0)
          : weekdayRevenue.revenue,
      })),
    [financialRevenueEvolution, isAverageWeekdayMetric],
  )

  const weekdayRevenueChart = useChart({
    data: weekdayRevenueChartData,
    series: [
      {
        name: 'revenue',
        color: 'secondary.solid',
        label: financialWeekdayMetricLabel[selectedWeekdayMetric],
      },
    ],
  })

  const selectWeekdayMetric = (
    selectedWeekdayMetric: FinancialWeekdayMetricType,
  ) => {
    void setSelectedWeekdayMetric(selectedWeekdayMetric)
  }

  const formatWeekdayRevenueValue = (revenueValue: unknown) =>
    formatCurrencyInCents(Number(revenueValue))

  return {
    weekdayRevenueChart,
    selectedWeekdayMetric,
    selectWeekdayMetric,
    formatWeekdayRevenueValue,
  }
}
