import { useQuery } from '@tanstack/react-query'

import { customerAppointmentSummaryQueryOptions } from '../queries/customers.query-options'
import { formatCustomerLastConcludedAppointment } from '../utils/customer-details-date'
import { useCustomerDetailsScope } from './use-customer-details-scope'

export function useCustomerAppointmentSummary() {
  const { customerDetailsScope, establishmentTimezone } =
    useCustomerDetailsScope()

  const {
    data: customerAppointmentSummary,
    isPending: isLoadingCustomerAppointmentSummary,
    error: customerAppointmentSummaryError,
    refetch: refetchCustomerAppointmentSummary,
  } = useQuery(customerAppointmentSummaryQueryOptions(customerDetailsScope))

  const totalCustomerAppointments = customerAppointmentSummary?.total

  const customerLastConcludedAppointmentLabel =
    customerAppointmentSummary?.lastConcludedAppointmentAt
      ? formatCustomerLastConcludedAppointment(
          customerAppointmentSummary.lastConcludedAppointmentAt,
          establishmentTimezone,
        )
      : '—'

  const customerAppointmentSummaryCards = customerAppointmentSummary
    ? [
        {
          title: 'Agendamentos',
          value: customerAppointmentSummary.total,
          valueColor: 'app.fg',
        },
        {
          title: 'Concluídos',
          value: customerAppointmentSummary.concluded,
          valueColor: { _light: 'teal.600', _dark: 'teal.300' },
        },
        {
          title: 'Cancelados',
          value: customerAppointmentSummary.cancelled,
          valueColor: 'app.fg',
        },
        {
          title: 'Último atendimento',
          value: customerLastConcludedAppointmentLabel,
          valueColor: 'app.fg',
        },
      ]
    : []

  const customerAppointmentSummarySkeletonCards = Array.from(
    { length: 4 },
    (_, customerAppointmentSummarySkeletonIndex) =>
      customerAppointmentSummarySkeletonIndex,
  )

  const retryCustomerAppointmentSummary = () => {
    void refetchCustomerAppointmentSummary()
  }

  return {
    totalCustomerAppointments,
    customerAppointmentSummaryCards,
    customerAppointmentSummarySkeletonCards,
    isLoadingCustomerAppointmentSummary,
    customerAppointmentSummaryError,
    retryCustomerAppointmentSummary,
  }
}
