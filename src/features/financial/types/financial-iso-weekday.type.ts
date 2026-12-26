export const FinancialIsoWeekday = {
  MONDAY: 1,
  TUESDAY: 2,
  WEDNESDAY: 3,
  THURSDAY: 4,
  FRIDAY: 5,
  SATURDAY: 6,
  SUNDAY: 7,
} as const

export const financialIsoWeekdayLabel: Record<number, string> = {
  [FinancialIsoWeekday.MONDAY]: 'Seg',
  [FinancialIsoWeekday.TUESDAY]: 'Ter',
  [FinancialIsoWeekday.WEDNESDAY]: 'Qua',
  [FinancialIsoWeekday.THURSDAY]: 'Qui',
  [FinancialIsoWeekday.FRIDAY]: 'Sex',
  [FinancialIsoWeekday.SATURDAY]: 'Sáb',
  [FinancialIsoWeekday.SUNDAY]: 'Dom',
}
