import { z } from 'zod'

import {
  FinancialPeriodApiResponseSchema,
  FinancialRankingMetricsApiResponseSchema,
} from './financial-response.api.schema'

export const GetFinancialRevenueByProfessionalApiResponseSchema =
  z.strictObject({
    period: FinancialPeriodApiResponseSchema,
    applicable: z.boolean(),
    totalRevenue: z.number().int(),
    professionals: z.array(
      FinancialRankingMetricsApiResponseSchema.extend({
        professionalId: z.uuid().nullable(),
        name: z.string().nullable(),
      }),
    ),
  })
