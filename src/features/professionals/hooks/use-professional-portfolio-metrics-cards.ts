import { useProfessionalMetrics } from './use-professional-metrics'

export function useProfessionalPortfolioMetricsCards() {
  const {
    professionalMetrics,
    professionalRecurringCustomersRateLabel,
    professionalCancellationRateLabel,
    isLoadingProfessionalMetrics,
    professionalMetricsError,
    retryProfessionalMetrics,
  } = useProfessionalMetrics()

  const professionalMetricsSkeletonCards = Array.from(
    { length: 4 },
    (_, professionalMetricSkeletonIndex) => professionalMetricSkeletonIndex,
  )

  const professionalMetricsCards = professionalMetrics
    ? [
        {
          title: 'Clientes na carteira',
          value: professionalMetrics.portfolioCustomers,
          helpText: `${professionalMetrics.newCustomers} novos · ${professionalMetrics.recurringCustomers} recorrentes`,
        },
        {
          title: 'Atendimentos',
          value: professionalMetrics.concludedAppointments,
          helpText: `${professionalMetrics.upcomingAppointments} próximos agendados`,
        },
        {
          title: 'Clientes recorrentes',
          value: professionalRecurringCustomersRateLabel,
          helpText: `${professionalMetrics.recurringCustomers} de ${professionalMetrics.attendedCustomers} atendidos`,
        },
        {
          title: 'Cancelamentos',
          value: professionalMetrics.cancelledAppointments,
          helpText: `taxa de ${professionalCancellationRateLabel}`,
        },
      ]
    : []
  const isLoadingProfessionalMetricsCards =
    isLoadingProfessionalMetrics || !professionalMetrics

  return {
    professionalMetricsCards,
    professionalMetricsSkeletonCards,
    isLoadingProfessionalMetricsCards,
    professionalMetricsError,
    retryProfessionalMetrics,
  }
}
