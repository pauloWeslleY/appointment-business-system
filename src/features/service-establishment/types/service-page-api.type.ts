import type z from 'zod'

import type {
  ServicePageApiRequestSchema,
  ServicePageApiResponseSchema,
  ServicePageItemApiResponseSchema,
} from '../schemas/service-page-api.schema'

export type ServicePageApiRequest = z.infer<typeof ServicePageApiRequestSchema>

export type ServicePageItemModel = z.infer<
  typeof ServicePageItemApiResponseSchema
>

export type ServicePageApiResponse = z.infer<
  typeof ServicePageApiResponseSchema
>
