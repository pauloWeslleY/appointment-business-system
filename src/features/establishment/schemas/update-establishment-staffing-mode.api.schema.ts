import z from 'zod'

import { EstablishmentStaffingModeSchema } from '../types/establishment-staffing-mode.type'

export const UpdateEstablishmentStaffingModeApiRequestSchema = z.strictObject({
  establishmentId: z.uuid(),
  staffingMode: EstablishmentStaffingModeSchema,
})

export const UpdateEstablishmentStaffingModeApiResponseSchema = z.strictObject({
  establishmentId: z.uuid(),
  staffingMode: EstablishmentStaffingModeSchema,
  updatedAt: z.iso.datetime({ offset: true }),
})
