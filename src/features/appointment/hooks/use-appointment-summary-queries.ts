import { queryOptions, useQueries } from '@tanstack/react-query'
import { useRouteContext } from '@tanstack/react-router'
import { useMemo } from 'react'

import { customerByIdQueryOptions } from '@/features/customers/queries/customers.query-options'
import type { EstablishmentSlugApiResponse } from '@/features/establishment/types/get-establishment-api.response.type'
import { professionalDetailsQueryOptions } from '@/features/professionals/queries/professionals.query-options'
import { serviceEstablishmentDetailQueryOptions } from '@/features/service-establishment/queries/service-establishment.query-options'
import { formattedPhone } from '@/shared/utils/formatted-mask'
import { formatCurrencyInCents } from '@/shared/utils/formatted-price'

import type { GetAppointmentByEstablishmentModel } from '../types/get-appointment-by-establishment.model'

export function useAppointmentSummaryQueries(
  appointment: GetAppointmentByEstablishmentModel,
  establishment: Pick<EstablishmentSlugApiResponse, 'organizationId'>,
) {
  const { session } = useRouteContext({
    from: '/_app/_authenticated/dashboard/$slug',
  })

  const [
    { data: detailedProfessional },
    { data: detailedCustomer },
    { data: detailedServiceAppointment },
  ] = useQueries({
    queries: [
      queryOptions({
        ...professionalDetailsQueryOptions(
          appointment.professionalId ?? undefined,
          session.user.id,
          session.session.activeOrganizationId ?? establishment.organizationId,
        ),
        select: (professional) => ({
          name: professional.professional.displayName,
        }),
      }),
      queryOptions({
        ...customerByIdQueryOptions(
          appointment.customerId,
          session.user.id,
          establishment.organizationId,
        ),
        select: (customer) => ({
          name: customer.name,
          phoneNumber:
            customer.phones.length > 0
              ? formattedPhone(customer.phones[0])
              : 'N/A',
        }),
      }),
      queryOptions({
        ...serviceEstablishmentDetailQueryOptions(
          appointment.serviceId,
          session.user.id,
          establishment.organizationId,
        ),
        select: (serviceEstablishment) => ({
          name: serviceEstablishment.name,
          price: formatCurrencyInCents(
            serviceEstablishment.servicePriceInCents,
          ),
        }),
      }),
    ],
  })

  const appointmentSummary = useMemo(
    () => ({
      professionalName: detailedProfessional?.name || 'N/A',
      customer: {
        name: detailedCustomer?.name || appointment.customerName,
        phoneNumber: detailedCustomer?.phoneNumber,
      },
      service: {
        name: detailedServiceAppointment?.name || appointment.serviceName,
        price: detailedServiceAppointment?.price || 'N/A',
      },
    }),
    [
      detailedProfessional,
      detailedCustomer,
      detailedServiceAppointment,
      appointment.serviceName,
      appointment.customerName,
    ],
  )

  return {
    appointmentSummary,
  }
}
