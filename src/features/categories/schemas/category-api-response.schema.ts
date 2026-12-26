import z from 'zod'

import { CategoryColorSchema } from '../types/category-color.type'

const CategoryBaseApiResponseSchema = z.object({
  id: z.uuid(),
  name: z.string().min(1),
  description: z.string().min(1).nullable(),
  color: CategoryColorSchema.nullable(),
  status: z.boolean(),
  isVisible: z.boolean(),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
})

export const CategoryApiResponseSchema = CategoryBaseApiResponseSchema.extend({
  establishmentId: z.uuid(),
})

export const CategoryListItemApiResponseSchema =
  CategoryBaseApiResponseSchema.extend({
    totalServices: z.number().int().nonnegative(),
    minDurationInMinutes: z.number().int().nonnegative().nullable(),
    maxDurationInMinutes: z.number().int().nonnegative().nullable(),
    minPriceInCents: z.number().int().nonnegative().nullable(),
    maxPriceInCents: z.number().int().nonnegative().nullable(),
  })

export const ListCategoriesApiResponseSchema = z.object({
  categories: z.array(CategoryListItemApiResponseSchema),
  total: z.number().int().nonnegative(),
  page: z.number().int().positive(),
  pageSize: z.number().int().positive(),
})

export const CategoryServiceCountApiResponseSchema = z.object({
  categoryId: z.uuid(),
  totalServices: z.number().int().nonnegative(),
  activeServices: z.number().int().nonnegative(),
  inactiveServices: z.number().int().nonnegative(),
})
