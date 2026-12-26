export const ChartBarName = {
  REVENUE: 'Receita',
  APPOINTMENTS: 'Agendamentos',
} as const

export type ChartBarNameType = (typeof ChartBarName)[keyof typeof ChartBarName]
