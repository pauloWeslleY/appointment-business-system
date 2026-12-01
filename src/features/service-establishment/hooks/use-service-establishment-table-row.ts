import { formatCurrencyInCents } from '@/shared/utils/formatted-price'

import type { ServicePageItemModel } from '../types/service-page-api.type'
import { formattedDurationInMinutesService } from '../utils/formatted-duration-in-minutes-service'

export function useServiceEstablishmentTableRow(service: ServicePageItemModel) {
  const servicePriceLabel = formatCurrencyInCents(service.servicePriceInCents)
  const serviceDurationLabel = formattedDurationInMinutesService(
    service.durationInMinutes ?? 0,
  )

  const serviceAppointmentsLabel =
    service.totalAppointments === 1
      ? '1 agendamento'
      : `${service.totalAppointments} agendamentos`

  return {
    servicePriceLabel,
    serviceDurationLabel,
    serviceAppointmentsLabel,
  }
}
