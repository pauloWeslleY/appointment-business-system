import z from 'zod'

import { CATEGORY_CONSTRAINTS } from '../constants/category-constraints'
import { CategoryColorSchema } from '../types/category-color.type'

const CategoryNameApiRequestSchema = z
  .string()
  .trim()
  .min(1)
  .max(CATEGORY_CONSTRAINTS.NAME_MAX_LENGTH)

const CategoryDescriptionApiRequestSchema = z
  .string()
  .trim()
  .min(1)
  .max(CATEGORY_CONSTRAINTS.DESCRIPTION_MAX_LENGTH)
  .nullable()

export const CategoryScopeApiRequestSchema = z.object({
  establishmentId: z.uuid(),
  categoryId: z.uuid(),
})

export const ListCategoriesApiRequestSchema = z.object({
  establishmentId: z.uuid(),
  page: z.number().int().min(1),
  pageSize: z.number().int().min(1).max(100),
  name: CategoryNameApiRequestSchema.optional(),
  status: z.boolean().optional(),
})

export const CreateCategoryApiRequestSchema = z.object({
  establishmentId: z.uuid(),
  name: CategoryNameApiRequestSchema,
  description: CategoryDescriptionApiRequestSchema,
  color: CategoryColorSchema,
})

export const UpdateCategoryApiRequestSchema =
  CategoryScopeApiRequestSchema.extend({
    name: CategoryNameApiRequestSchema,
    description: CategoryDescriptionApiRequestSchema,
    color: CategoryColorSchema,
  })

export const ChangeCategoryStatusApiRequestSchema =
  CategoryScopeApiRequestSchema.extend({
    status: z.boolean(),
  })

export const ChangeCategoryVisibilityApiRequestSchema =
  CategoryScopeApiRequestSchema.extend({
    isVisible: z.boolean(),
  })
