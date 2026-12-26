import { z } from 'zod'

export const FinancialGranularity = {
  HOUR: 'hour',
  DAY: 'day',
  WEEK: 'week',
  MONTH: 'month',
} as const

export const FinancialGranularitySchema = z.enum(FinancialGranularity)

export type FinancialGranularityType = z.infer<
  typeof FinancialGranularitySchema
>

export const financialGranularityBucketFormat: Record<
  FinancialGranularityType,
  string
> = {
  [FinancialGranularity.HOUR]: 'HH[h]',
  [FinancialGranularity.DAY]: 'DD/MM',
  [FinancialGranularity.WEEK]: 'DD/MM',
  [FinancialGranularity.MONTH]: 'MMM/YY',
}

export const financialGranularityLabel: Record<
  FinancialGranularityType,
  string
> = {
  [FinancialGranularity.HOUR]: 'por hora',
  [FinancialGranularity.DAY]: 'por dia',
  [FinancialGranularity.WEEK]: 'por semana',
  [FinancialGranularity.MONTH]: 'por mês',
}
