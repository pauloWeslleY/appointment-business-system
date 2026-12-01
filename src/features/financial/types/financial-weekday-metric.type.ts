import { z } from 'zod'

export const FinancialWeekdayMetric = {
  TOTAL: 'total',
  AVERAGE: 'average',
} as const

export const FinancialWeekdayMetricSchema = z.enum(FinancialWeekdayMetric)

export type FinancialWeekdayMetricType = z.infer<
  typeof FinancialWeekdayMetricSchema
>

export const financialWeekdayMetricLabel: Record<
  FinancialWeekdayMetricType,
  string
> = {
  [FinancialWeekdayMetric.TOTAL]: 'Total',
  [FinancialWeekdayMetric.AVERAGE]: 'Média por dia',
}
