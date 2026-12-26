import { z } from 'zod'

export const FinancialPeriodApiResponseSchema = z.strictObject({
  startDate: z.iso.date(),
  endDate: z.iso.date(),
})

export const FinancialRankingMetricsApiResponseSchema = z.strictObject({
  revenue: z.number().int(),
  concludedCount: z.number().int(),
  averageTicket: z.number().int().nullable(),
  share: z.number().nullable(),
})
