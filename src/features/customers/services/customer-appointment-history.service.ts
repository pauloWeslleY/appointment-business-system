import z from 'zod'

import { BadRequestError } from '@/shared/errors'
import { httpDependencies } from '@/shared/factory/http-dependencies'
import { HttpMethod } from '@/shared/protocols'

import {
  CustomerAppointmentHistoryContextApiRequestSchema,
  ListCustomerAppointmentHistoryApiRequestSchema,
} from '../schemas/customer-appointment-history-request.api.schema'
import {
  CustomerAppointmentSummaryApiResponseSchema,
  ListCustomerAppointmentHistoryApiResponseSchema,
} from '../schemas/customer-appointment-history-response.api.schema'
import type {
  CustomerAppointmentHistoryContextApiRequest,
  CustomerAppointmentSummaryApiResponse,
  ListCustomerAppointmentHistoryApiRequest,
  ListCustomerAppointmentHistoryApiResponse,
} from '../types/customer-appointment-history-api.type'

function customerAppointmentHistoryUrl({
  customerId,
  establishmentId,
}: CustomerAppointmentHistoryContextApiRequest): string {
  return `/admin/customers/${customerId}/establishments/${establishmentId}/appointments`
}

export async function getCustomerAppointmentSummaryService(
  customerAppointmentHistoryContext: CustomerAppointmentHistoryContextApiRequest,
): Promise<CustomerAppointmentSummaryApiResponse> {
  const validatedCustomerAppointmentHistoryContext =
    CustomerAppointmentHistoryContextApiRequestSchema.parse(
      customerAppointmentHistoryContext,
    )
  const { api, validate } =
    httpDependencies<CustomerAppointmentSummaryApiResponse>()
  const customerAppointmentSummaryResponse = await api.request({
    method: HttpMethod.GET,
    url: `${customerAppointmentHistoryUrl(validatedCustomerAppointmentHistoryContext)}/summary`,
  })

  const customerAppointmentSummaryValidation =
    CustomerAppointmentSummaryApiResponseSchema.safeParse(
      validate.errors(customerAppointmentSummaryResponse),
    )

  if (!customerAppointmentSummaryValidation.success) {
    throw new BadRequestError(
      z.prettifyError(customerAppointmentSummaryValidation.error),
    )
  }

  return customerAppointmentSummaryValidation.data
}

export async function listCustomerAppointmentHistoryService(
  customerAppointmentHistoryRequest: ListCustomerAppointmentHistoryApiRequest,
): Promise<ListCustomerAppointmentHistoryApiResponse> {
  const {
    customerId,
    establishmentId,
    view,
    professionalId,
    startsAt,
    endsAt,
    cursor,
    limit,
  } = ListCustomerAppointmentHistoryApiRequestSchema.parse(
    customerAppointmentHistoryRequest,
  )
  const { api, validate } =
    httpDependencies<ListCustomerAppointmentHistoryApiResponse>()
  const customerAppointmentHistoryResponse = await api.request({
    method: HttpMethod.GET,
    url: customerAppointmentHistoryUrl({ customerId, establishmentId }),
    params: {
      view,
      professionalId,
      startsAt,
      endsAt,
      cursorStartsAt: cursor?.startsAt,
      cursorId: cursor?.id,
      limit,
    },
  })

  const customerAppointmentHistoryValidation =
    ListCustomerAppointmentHistoryApiResponseSchema.safeParse(
      validate.errors(customerAppointmentHistoryResponse),
    )

  if (!customerAppointmentHistoryValidation.success) {
    throw new BadRequestError(
      z.prettifyError(customerAppointmentHistoryValidation.error),
    )
  }

  return customerAppointmentHistoryValidation.data
}
