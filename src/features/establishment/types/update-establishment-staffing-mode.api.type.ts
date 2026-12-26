import type z from 'zod'

import type {
  UpdateEstablishmentStaffingModeApiRequestSchema,
  UpdateEstablishmentStaffingModeApiResponseSchema,
} from '../schemas/update-establishment-staffing-mode.api.schema'

export type UpdateEstablishmentStaffingModeApiRequest = z.infer<
  typeof UpdateEstablishmentStaffingModeApiRequestSchema
>

export type UpdateEstablishmentStaffingModeApiResponse = z.infer<
  typeof UpdateEstablishmentStaffingModeApiResponseSchema
>
