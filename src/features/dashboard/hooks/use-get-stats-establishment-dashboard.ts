import { useMemo } from 'react'

import { formatCurrencyInCents } from '@/shared/utils/formatted-price'

import type { DashboardQueryApiRequest } from '../types/dashboard-query.api.type'
import { useDashboardOverview } from './use-dashboard-overview'

const converteToStringStatsDashboard = (value?: number) =>
  value ? value.toString() : '0'

export function useGetStatsEstablishmentDashboard(
  params: DashboardQueryApiRequest,
) {
  const {
    data: statsEstablishmentDashboard,
    error: errorStatsEstablishmentDashboard,
    isLoading: isLoadingStatsEstablishmentDashboard,
  } = useDashboardOverview(params, ({ stats }) => {
    if (!stats) {
      throw new Error('Você não tem permissão para consultar o faturamento.')
    }
    return stats
  })

  const loadStatsEstablishmentDashboard = useMemo(
    () => ({
      totalRevenue: formatCurrencyInCents(
        statsEstablishmentDashboard?.totalRevenue ?? 0,
      ),
      totalAppointments: converteToStringStatsDashboard(
        statsEstablishmentDashboard?.totalAppointments,
      ),
      totalClients: converteToStringStatsDashboard(
        statsEstablishmentDashboard?.totalClients,
      ),
      totalServices: converteToStringStatsDashboard(
        statsEstablishmentDashboard?.totalServices,
      ),
    }),
    [statsEstablishmentDashboard],
  )

  return {
    errorStatsEstablishmentDashboard,
    isLoadingStatsEstablishmentDashboard,
    loadStatsEstablishmentDashboard,
  }
}
