import type { z } from 'zod'

import type { FinancialQueryApiRequestSchema } from '../schemas/financial-query.api.schema'
import type { FinancialPeriodApiResponseSchema } from '../schemas/financial-response.api.schema'
import type { GetFinancialOverviewApiResponseSchema } from '../schemas/get-financial-overview.api.schema'
import type { GetFinancialRevenueByProfessionalApiResponseSchema } from '../schemas/get-financial-revenue-by-professional.api.schema'
import type { GetFinancialRevenueByServiceApiResponseSchema } from '../schemas/get-financial-revenue-by-service.api.schema'
import type { GetFinancialRevenueEvolutionApiResponseSchema } from '../schemas/get-financial-revenue-evolution.api.schema'

export type FinancialQueryApiRequest = z.infer<
  typeof FinancialQueryApiRequestSchema
>

export type FinancialPeriodApiResponse = z.infer<
  typeof FinancialPeriodApiResponseSchema
>

export type GetFinancialOverviewApiResponse = z.infer<
  typeof GetFinancialOverviewApiResponseSchema
>

export type GetFinancialRevenueEvolutionApiResponse = z.infer<
  typeof GetFinancialRevenueEvolutionApiResponseSchema
>

export type GetFinancialRevenueByServiceApiResponse = z.infer<
  typeof GetFinancialRevenueByServiceApiResponseSchema
>

export type GetFinancialRevenueByProfessionalApiResponse = z.infer<
  typeof GetFinancialRevenueByProfessionalApiResponseSchema
>
