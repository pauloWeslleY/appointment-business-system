import z from 'zod'

import { BadRequestError } from '@/shared/errors'
import { httpDependencies } from '@/shared/factory/http-dependencies'
import { HttpMethod } from '@/shared/protocols'

import {
  ListProfessionalAppointmentsApiRequestSchema,
  ListProfessionalCustomersApiRequestSchema,
  ProfessionalMetricsApiRequestSchema,
} from '../schemas/professional-portfolio-request.api.schema'
import {
  ListProfessionalAppointmentsApiResponseSchema,
  ListProfessionalCustomersApiResponseSchema,
  ProfessionalMetricsApiResponseSchema,
} from '../schemas/professional-portfolio-response.api.schema'
import type {
  ListProfessionalAppointmentsApiRequest,
  ListProfessionalAppointmentsApiResponse,
  ListProfessionalCustomersApiRequest,
  ListProfessionalCustomersApiResponse,
  ProfessionalMetricsApiRequest,
  ProfessionalMetricsApiResponse,
} from '../types/professional-portfolio-api.type'

function parseProfessionalPortfolioResponse<TResponse>(
  responseSchema: z.ZodType<TResponse>,
  responseBody: unknown,
): TResponse {
  const validatedResponse = responseSchema.safeParse(responseBody)

  if (!validatedResponse.success) {
    throw new BadRequestError(z.prettifyError(validatedResponse.error))
  }

  return validatedResponse.data
}

export async function getProfessionalMetricsService(
  professionalMetricsRequest: ProfessionalMetricsApiRequest,
  signal?: AbortSignal,
): Promise<ProfessionalMetricsApiResponse> {
  const { professionalId, establishmentId } =
    ProfessionalMetricsApiRequestSchema.parse(professionalMetricsRequest)
  const { api, validate } = httpDependencies<ProfessionalMetricsApiResponse>()
  const response = await api.request({
    method: HttpMethod.GET,
    url: `/admin/professionals/${professionalId}/metrics`,
    params: { establishmentId },
    signal,
  })

  return parseProfessionalPortfolioResponse(
    ProfessionalMetricsApiResponseSchema,
    validate.errors(response),
  )
}

export async function listProfessionalCustomersService(
  listProfessionalCustomersRequest: ListProfessionalCustomersApiRequest,
  signal?: AbortSignal,
): Promise<ListProfessionalCustomersApiResponse> {
  const {
    professionalId,
    establishmentId,
    search,
    relationship,
    serviceId,
    startDate,
    endDate,
    sortBy,
    cursor,
  } = ListProfessionalCustomersApiRequestSchema.parse(
    listProfessionalCustomersRequest,
  )
  const { api, validate } =
    httpDependencies<ListProfessionalCustomersApiResponse>()
  const response = await api.request({
    method: HttpMethod.GET,
    url: `/admin/professionals/${professionalId}/customers`,
    params: {
      establishmentId,
      search,
      relationship,
      serviceId,
      startDate,
      endDate,
      sortBy,
      cursor: cursor ?? undefined,
    },
    signal,
  })

  return parseProfessionalPortfolioResponse(
    ListProfessionalCustomersApiResponseSchema,
    validate.errors(response),
  )
}

export async function listProfessionalAppointmentsService(
  listProfessionalAppointmentsRequest: ListProfessionalAppointmentsApiRequest,
  signal?: AbortSignal,
): Promise<ListProfessionalAppointmentsApiResponse> {
  const {
    professionalId,
    establishmentId,
    view,
    customerId,
    serviceId,
    startDate,
    endDate,
    status,
    cursor,
  } = ListProfessionalAppointmentsApiRequestSchema.parse(
    listProfessionalAppointmentsRequest,
  )
  const { api, validate } =
    httpDependencies<ListProfessionalAppointmentsApiResponse>()
  const response = await api.request({
    method: HttpMethod.GET,
    url: `/admin/professionals/${professionalId}/appointments`,
    params: {
      establishmentId,
      view,
      customerId,
      serviceId,
      startDate,
      endDate,
      status,
      cursor: cursor ?? undefined,
    },
    signal,
  })

  return parseProfessionalPortfolioResponse(
    ListProfessionalAppointmentsApiResponseSchema,
    validate.errors(response),
  )
}
