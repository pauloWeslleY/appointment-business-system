import { z } from 'zod'

import {
  FinancialPeriodApiResponseSchema,
  FinancialRankingMetricsApiResponseSchema,
} from './financial-response.api.schema'

export const GetFinancialRevenueByServiceApiResponseSchema = z.strictObject({
  period: FinancialPeriodApiResponseSchema,
  totalRevenue: z.number().int(),
  services: z.array(
    FinancialRankingMetricsApiResponseSchema.extend({
      serviceId: z.uuid(),
      name: z.string(),
    }),
  ),
})
