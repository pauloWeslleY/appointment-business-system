import { z } from 'zod'

export const FinancialPeriodPreset = {
  CURRENT_MONTH: 'current-month',
  PREVIOUS_MONTH: 'previous-month',
  LAST_SEVEN_DAYS: 'last-seven-days',
  LAST_THIRTY_DAYS: 'last-thirty-days',
  LAST_NINETY_DAYS: 'last-ninety-days',
  CURRENT_YEAR: 'current-year',
} as const

export const FinancialPeriodPresetSchema = z.enum(FinancialPeriodPreset)

export type FinancialPeriodPresetType = z.infer<
  typeof FinancialPeriodPresetSchema
>

export const financialPeriodPresetLabel: Record<
  FinancialPeriodPresetType,
  string
> = {
  [FinancialPeriodPreset.CURRENT_MONTH]: 'Este mês',
  [FinancialPeriodPreset.PREVIOUS_MONTH]: 'Mês anterior',
  [FinancialPeriodPreset.LAST_SEVEN_DAYS]: 'Últimos 7 dias',
  [FinancialPeriodPreset.LAST_THIRTY_DAYS]: 'Últimos 30 dias',
  [FinancialPeriodPreset.LAST_NINETY_DAYS]: 'Últimos 90 dias',
  [FinancialPeriodPreset.CURRENT_YEAR]: 'Este ano',
}
