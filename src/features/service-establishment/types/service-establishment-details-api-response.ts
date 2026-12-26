import type { z } from 'zod'

import type { ServiceEstablishmentDetailsApiResponseSchema } from '../schemas/service-establishment-api-response.schema'

export type ServiceEstablishmentDetailsApiResponse = z.infer<
  typeof ServiceEstablishmentDetailsApiResponseSchema
>
