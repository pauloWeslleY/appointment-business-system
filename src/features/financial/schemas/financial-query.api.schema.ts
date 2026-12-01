import { z } from 'zod'

const FINANCIAL_FILTER_MAX_IDS = 50

const FinancialFilterIdsApiRequestSchema = z
  .array(z.uuid())
  .max(FINANCIAL_FILTER_MAX_IDS)

export const FinancialQueryApiRequestSchema = z.strictObject({
  establishmentId: z.uuid(),
  startDate: z.iso.date().optional(),
  endDate: z.iso.date().optional(),
  serviceIds: FinancialFilterIdsApiRequestSchema,
  professionalIds: FinancialFilterIdsApiRequestSchema,
})
