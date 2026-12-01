export const FinancialRevenueTrend = {
  UP: 'up',
  DOWN: 'down',
  STABLE: 'stable',
  UNAVAILABLE: 'unavailable',
} as const

export type FinancialRevenueTrendType =
  (typeof FinancialRevenueTrend)[keyof typeof FinancialRevenueTrend]

export const financialRevenueTrendColorPalette: Record<
  FinancialRevenueTrendType,
  string
> = {
  [FinancialRevenueTrend.UP]: 'green',
  [FinancialRevenueTrend.DOWN]: 'red',
  [FinancialRevenueTrend.STABLE]: 'gray',
  [FinancialRevenueTrend.UNAVAILABLE]: 'gray',
}

export function financialRevenueTrend(
  realizedRevenueVariation: number | null,
): FinancialRevenueTrendType {
  if (realizedRevenueVariation === null) {
    return FinancialRevenueTrend.UNAVAILABLE
  }

  if (realizedRevenueVariation > 0) {
    return FinancialRevenueTrend.UP
  }

  if (realizedRevenueVariation < 0) {
    return FinancialRevenueTrend.DOWN
  }

  return FinancialRevenueTrend.STABLE
}
