import { z } from 'zod'

export const FinancialRouteSearchSchema = z.object({
  from: z.iso.date().optional(),
  to: z.iso.date().optional(),
  services: z.string().optional(),
  professionals: z.string().optional(),
})
