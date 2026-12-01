import { z } from 'zod'

import { BadRequestError } from '@/shared/errors'
import { httpDependencies } from '@/shared/factory/http-dependencies'
import { HttpMethod } from '@/shared/protocols'

import { FinancialQueryApiRequestSchema } from '../schemas/financial-query.api.schema'
import { GetFinancialOverviewApiResponseSchema } from '../schemas/get-financial-overview.api.schema'
import { GetFinancialRevenueByProfessionalApiResponseSchema } from '../schemas/get-financial-revenue-by-professional.api.schema'
import { GetFinancialRevenueByServiceApiResponseSchema } from '../schemas/get-financial-revenue-by-service.api.schema'
import { GetFinancialRevenueEvolutionApiResponseSchema } from '../schemas/get-financial-revenue-evolution.api.schema'
import type {
  FinancialQueryApiRequest,
  GetFinancialOverviewApiResponse,
  GetFinancialRevenueByProfessionalApiResponse,
  GetFinancialRevenueByServiceApiResponse,
  GetFinancialRevenueEvolutionApiResponse,
} from '../types/financial-api.type'

const FINANCIAL_FILTER_IDS_SEPARATOR = ','

function joinFinancialFilterIds(filterIds: string[]): string | undefined {
  if (filterIds.length === 0) {
    return undefined
  }

  return filterIds.join(FINANCIAL_FILTER_IDS_SEPARATOR)
}

function buildFinancialRequest(financialQuery: FinancialQueryApiRequest) {
  const validatedFinancialQuery =
    FinancialQueryApiRequestSchema.parse(financialQuery)

  return {
    establishmentId: validatedFinancialQuery.establishmentId,
    params: {
      startDate: validatedFinancialQuery.startDate,
      endDate: validatedFinancialQuery.endDate,
      serviceIds: joinFinancialFilterIds(validatedFinancialQuery.serviceIds),
      professionalIds: joinFinancialFilterIds(
        validatedFinancialQuery.professionalIds,
      ),
    },
  }
}

export async function getFinancialOverviewService(
  financialQuery: FinancialQueryApiRequest,
  signal?: AbortSignal,
): Promise<GetFinancialOverviewApiResponse> {
  const { establishmentId, params } = buildFinancialRequest(financialQuery)
  const { api, validate } = httpDependencies<GetFinancialOverviewApiResponse>()
  const response = await api.request({
    method: HttpMethod.GET,
    url: `/admin/establishments/${establishmentId}/financial/overview`,
    params,
    signal,
  })

  const validatedResponse = GetFinancialOverviewApiResponseSchema.safeParse(
    validate.errors(response),
  )

  if (!validatedResponse.success) {
    throw new BadRequestError(z.prettifyError(validatedResponse.error))
  }

  return validatedResponse.data
}

export async function getFinancialRevenueEvolutionService(
  financialQuery: FinancialQueryApiRequest,
  signal?: AbortSignal,
): Promise<GetFinancialRevenueEvolutionApiResponse> {
  const { establishmentId, params } = buildFinancialRequest(financialQuery)
  const { api, validate } =
    httpDependencies<GetFinancialRevenueEvolutionApiResponse>()
  const response = await api.request({
    method: HttpMethod.GET,
    url: `/admin/establishments/${establishmentId}/financial/revenue-evolution`,
    params,
    signal,
  })

  const validatedResponse =
    GetFinancialRevenueEvolutionApiResponseSchema.safeParse(
      validate.errors(response),
    )

  if (!validatedResponse.success) {
    throw new BadRequestError(z.prettifyError(validatedResponse.error))
  }

  return validatedResponse.data
}

export async function getFinancialRevenueByServiceService(
  financialQuery: FinancialQueryApiRequest,
  signal?: AbortSignal,
): Promise<GetFinancialRevenueByServiceApiResponse> {
  const { establishmentId, params } = buildFinancialRequest(financialQuery)
  const { api, validate } =
    httpDependencies<GetFinancialRevenueByServiceApiResponse>()
  const response = await api.request({
    method: HttpMethod.GET,
    url: `/admin/establishments/${establishmentId}/financial/revenue-by-service`,
    params,
    signal,
  })

  const validatedResponse =
    GetFinancialRevenueByServiceApiResponseSchema.safeParse(
      validate.errors(response),
    )

  if (!validatedResponse.success) {
    throw new BadRequestError(z.prettifyError(validatedResponse.error))
  }

  return validatedResponse.data
}

export async function getFinancialRevenueByProfessionalService(
  financialQuery: FinancialQueryApiRequest,
  signal?: AbortSignal,
): Promise<GetFinancialRevenueByProfessionalApiResponse> {
  const { establishmentId, params } = buildFinancialRequest(financialQuery)
  const { api, validate } =
    httpDependencies<GetFinancialRevenueByProfessionalApiResponse>()
  const response = await api.request({
    method: HttpMethod.GET,
    url: `/admin/establishments/${establishmentId}/financial/revenue-by-professional`,
    params,
    signal,
  })

  const validatedResponse =
    GetFinancialRevenueByProfessionalApiResponseSchema.safeParse(
      validate.errors(response),
    )

  if (!validatedResponse.success) {
    throw new BadRequestError(z.prettifyError(validatedResponse.error))
  }

  return validatedResponse.data
}
