import { z } from 'zod'

import { FinancialPeriodApiResponseSchema } from './financial-response.api.schema'

export const GetFinancialOverviewApiResponseSchema = z.strictObject({
  period: FinancialPeriodApiResponseSchema,
  comparison: z.strictObject({
    current: FinancialPeriodApiResponseSchema,
    previous: FinancialPeriodApiResponseSchema,
  }),
  realizedRevenue: z.number().int(),
  forecastRevenue: z.number().int(),
  cancelledPotentialRevenue: z.number().int(),
  averageTicket: z.number().int().nullable(),
  concludedCount: z.number().int(),
  cancelledCount: z.number().int(),
  distinctCustomers: z.number().int(),
  comparableRealizedRevenue: z.number().int(),
  previousRealizedRevenue: z.number().int(),
  realizedRevenueVariation: z.number().nullable(),
  professionalRankingAvailable: z.boolean(),
})
