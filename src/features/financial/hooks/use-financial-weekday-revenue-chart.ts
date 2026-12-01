import { useChart } from '@chakra-ui/charts'
import { useMemo, useState } from 'react'

import { formatCurrencyInCents } from '@/shared/utils/formatted-price'

import type { GetFinancialRevenueEvolutionApiResponse } from '../types/financial-api.type'
import { financialIsoWeekdayLabel } from '../types/financial-iso-weekday.type'
import {
  FinancialWeekdayMetric,
  financialWeekdayMetricLabel,
  FinancialWeekdayMetricSchema,
  type FinancialWeekdayMetricType,
} from '../types/financial-weekday-metric.type'

export function useFinancialWeekdayRevenueChart(
  financialRevenueEvolution: GetFinancialRevenueEvolutionApiResponse,
) {
  const [selectedWeekdayMetric, setSelectedWeekdayMetric] =
    useState<FinancialWeekdayMetricType>(FinancialWeekdayMetric.TOTAL)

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

  const weekdayMetricOptions = Object.values(FinancialWeekdayMetric).map(
    (weekdayMetric) => ({
      weekdayMetric,
      label: financialWeekdayMetricLabel[weekdayMetric],
    }),
  )

  const selectWeekdayMetric = (selectedValue: string | null) => {
    const weekdayMetricValidation =
      FinancialWeekdayMetricSchema.safeParse(selectedValue)

    if (!weekdayMetricValidation.success) {
      return
    }

    setSelectedWeekdayMetric(weekdayMetricValidation.data)
  }

  const formatWeekdayRevenueValue = (revenueValue: unknown) =>
    formatCurrencyInCents(Number(revenueValue))

  return {
    weekdayRevenueChart,
    selectedWeekdayMetric,
    weekdayMetricOptions,
    selectWeekdayMetric,
    formatWeekdayRevenueValue,
  }
}
