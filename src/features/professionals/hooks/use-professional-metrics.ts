import { useQuery } from '@tanstack/react-query'

import { professionalMetricsQueryOptions } from '../queries/professionals.query-options'
import { useProfessionalPortfolioScope } from './use-professional-portfolio-scope'

const professionalPercentFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'percent',
  maximumFractionDigits: 1,
})

function formatProfessionalPercent(percentValue: number | null): string {
  if (percentValue === null) {
    return '—'
  }

  return professionalPercentFormatter.format(percentValue)
}

export function useProfessionalMetrics() {
  const { professionalPortfolioScope } = useProfessionalPortfolioScope()

  const {
    data: professionalMetrics,
    isPending: isLoadingProfessionalMetrics,
    error: professionalMetricsError,
    refetch: refetchProfessionalMetrics,
  } = useQuery(professionalMetricsQueryOptions(professionalPortfolioScope))

  const hasAttendedProfessionalCustomers =
    (professionalMetrics?.attendedCustomers ?? 0) > 0
  const professionalRecurringCustomersRate =
    professionalMetrics && hasAttendedProfessionalCustomers
      ? professionalMetrics.recurringCustomers /
        professionalMetrics.attendedCustomers
      : null
  const professionalRecurringCustomersRateLabel = formatProfessionalPercent(
    professionalRecurringCustomersRate,
  )
  const professionalCancellationRateLabel = formatProfessionalPercent(
    professionalMetrics?.cancellationRate ?? null,
  )

  const retryProfessionalMetrics = () => {
    void refetchProfessionalMetrics()
  }

  return {
    professionalMetrics,
    professionalRecurringCustomersRateLabel,
    professionalCancellationRateLabel,
    isLoadingProfessionalMetrics,
    professionalMetricsError,
    retryProfessionalMetrics,
  }
}
