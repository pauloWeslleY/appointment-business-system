import { useQuery } from '@tanstack/react-query'

import { customerNextAppointmentQueryOptions } from '../queries/customers.query-options'
import type { CustomerAppointmentHistoryItemApiResponse } from '../types/customer-appointment-history-api.type'
import {
  formatCustomerNextAppointmentCalendar,
  formatCustomerNextAppointmentSchedule,
} from '../utils/customer-details-date'
import { useCustomerDetailsScope } from './use-customer-details-scope'

export function useCustomerNextAppointment() {
  const { customerDetailsScope, establishmentTimezone } =
    useCustomerDetailsScope()

  const { data: customerNextAppointmentPage } = useQuery(
    customerNextAppointmentQueryOptions(customerDetailsScope),
  )

  const toCustomerNextAppointmentCard = (
    customerNextAppointment: CustomerAppointmentHistoryItemApiResponse,
  ) => {
    const { monthLabel, dayLabel } = formatCustomerNextAppointmentCalendar(
      customerNextAppointment.startsAt,
      establishmentTimezone,
    )
    const customerNextAppointmentTitle =
      customerNextAppointment.professionalName
        ? `${customerNextAppointment.serviceName} com ${customerNextAppointment.professionalName}`
        : customerNextAppointment.serviceName

    return {
      monthLabel,
      dayLabel,
      title: customerNextAppointmentTitle,
      schedule: formatCustomerNextAppointmentSchedule(
        customerNextAppointment.startsAt,
        customerNextAppointment.endsAt,
        establishmentTimezone,
      ),
    }
  }

  const customerNextAppointment = customerNextAppointmentPage?.items[0]
  const customerNextAppointmentCard = customerNextAppointment
    ? toCustomerNextAppointmentCard(customerNextAppointment)
    : undefined

  return {
    customerNextAppointmentCard,
  }
}
