import {
  CalendarCheck2Icon,
  CalendarClockIcon,
  CalendarXIcon,
  ReceiptTextIcon,
} from 'lucide-react'

import { formatCurrencyInCents } from '@/shared/utils/formatted-price'

import {
  financialRevenueTrend,
  financialRevenueTrendColorPalette,
} from '../types/financial-revenue-trend.type'
import {
  formatFinancialPercentage,
  formatFinancialPeriod,
} from '../utils/format-financial-values'
import { useFinancialOverview } from './use-financial-overview'

export function useFinancialOverviewStats() {
  const {
    financialOverview,
    financialOverviewError,
    isLoadingFinancialOverview,
    isRefreshingFinancialOverview,
    retryFinancialOverview,
  } = useFinancialOverview()

  const financialOverviewStats = financialOverview
    ? [
        {
          title: 'Faturamento realizado',
          value: formatCurrencyInCents(financialOverview.realizedRevenue),
          helpText: `${financialOverview.concludedCount} atendimentos concluídos`,
          icon: CalendarCheck2Icon,
          colorPalette: 'green',
        },
        {
          title: 'Faturamento previsto',
          value: formatCurrencyInCents(financialOverview.forecastRevenue),
          helpText: 'Agendamentos pendentes e confirmados',
          icon: CalendarClockIcon,
          colorPalette: 'blue',
        },
        {
          title: 'Ticket médio',
          value:
            financialOverview.averageTicket === null
              ? '—'
              : formatCurrencyInCents(financialOverview.averageTicket),
          helpText: `${financialOverview.distinctCustomers} clientes atendidos`,
          icon: ReceiptTextIcon,
          colorPalette: 'purple',
        },
        {
          title: 'Receita cancelada',
          value: formatCurrencyInCents(
            financialOverview.cancelledPotentialRevenue,
          ),
          helpText: `${financialOverview.cancelledCount} cancelamentos`,
          icon: CalendarXIcon,
          colorPalette: 'red',
        },
      ]
    : []

  const realizedRevenueVariation =
    financialOverview?.realizedRevenueVariation ?? null
  const realizedRevenueTrend = financialRevenueTrend(realizedRevenueVariation)
  const realizedRevenueTrendColorPalette =
    financialRevenueTrendColorPalette[realizedRevenueTrend]
  const formattedRealizedRevenueVariation =
    realizedRevenueVariation === null
      ? 'Sem base de comparação'
      : formatFinancialPercentage(realizedRevenueVariation)
  const financialComparisonDescription = financialOverview
    ? `${formatFinancialPeriod(financialOverview.comparison.current)} comparado a ${formatFinancialPeriod(financialOverview.comparison.previous)}`
    : ''

  return {
    financialOverviewStats,
    financialOverviewError,
    isLoadingFinancialOverview,
    isRefreshingFinancialOverview,
    realizedRevenueTrend,
    realizedRevenueTrendColorPalette,
    formattedRealizedRevenueVariation,
    financialComparisonDescription,
    retryFinancialOverview,
  }
}
