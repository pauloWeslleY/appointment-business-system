import { z } from 'zod'

import { FinancialGranularitySchema } from '../types/financial-granularity.type'
import { FinancialIsoWeekday } from '../types/financial-iso-weekday.type'
import { FinancialPeriodApiResponseSchema } from './financial-response.api.schema'

export const GetFinancialRevenueEvolutionApiResponseSchema = z.strictObject({
  period: FinancialPeriodApiResponseSchema,
  granularity: FinancialGranularitySchema,
  series: z.array(
    z.strictObject({
      bucketStart: z.string(),
      revenue: z.number().int(),
      concludedCount: z.number().int(),
    }),
  ),
  weekdays: z.array(
    z.strictObject({
      weekday: z
        .number()
        .int()
        .min(FinancialIsoWeekday.MONDAY)
        .max(FinancialIsoWeekday.SUNDAY),
      revenue: z.number().int(),
      concludedCount: z.number().int(),
      occurrences: z.number().int(),
      averageRevenue: z.number().int().nullable(),
    }),
  ),
})
