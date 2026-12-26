import z from 'zod'

import { CategoryColorSchema } from '@/features/categories/types/category-color.type'

import { ServiceEstablishmentListItemApiResponseSchema } from './service-establishment-api-response.schema'

export const ServicePageApiRequestSchema = z.object({
  establishmentId: z.uuid(),
  page: z.number().int().min(1).max(1_000_000),
  pageSize: z.number().int().min(1).max(100),
  q: z.string().max(200).optional(),
  active: z.boolean().optional(),
  categoryId: z.uuid().optional(),
})

export const ServicePageItemApiResponseSchema =
  ServiceEstablishmentListItemApiResponseSchema.extend({
    category: z.object({
      id: z.uuid(),
      name: z.string().min(1),
      color: CategoryColorSchema.nullable(),
    }),
  })

export const ServicePageApiResponseSchema = z.object({
  services: z.array(ServicePageItemApiResponseSchema),
  total: z.number().int().nonnegative(),
  summary: z.object({
    totalServices: z.number().int().nonnegative(),
    activeServices: z.number().int().nonnegative(),
    inactiveServices: z.number().int().nonnegative(),
    totalValueInCents: z.number().int().nonnegative().safe(),
    totalAppointments: z.number().int().nonnegative(),
  }),
})
