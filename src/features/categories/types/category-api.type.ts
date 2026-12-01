import type z from 'zod'

import type {
  CategoryScopeApiRequestSchema,
  ChangeCategoryStatusApiRequestSchema,
  ChangeCategoryVisibilityApiRequestSchema,
  CreateCategoryApiRequestSchema,
  ListCategoriesApiRequestSchema,
  UpdateCategoryApiRequestSchema,
} from '../schemas/category-api-request.schema'
import type {
  CategoryApiResponseSchema,
  CategoryListItemApiResponseSchema,
  CategoryServiceCountApiResponseSchema,
  ListCategoriesApiResponseSchema,
} from '../schemas/category-api-response.schema'

export type CategoryScopeApiRequest = z.infer<
  typeof CategoryScopeApiRequestSchema
>

export type ListCategoriesApiRequest = z.infer<
  typeof ListCategoriesApiRequestSchema
>

export type CreateCategoryApiRequest = z.infer<
  typeof CreateCategoryApiRequestSchema
>

export type UpdateCategoryApiRequest = z.infer<
  typeof UpdateCategoryApiRequestSchema
>

export type ChangeCategoryStatusApiRequest = z.infer<
  typeof ChangeCategoryStatusApiRequestSchema
>

export type ChangeCategoryVisibilityApiRequest = z.infer<
  typeof ChangeCategoryVisibilityApiRequestSchema
>

export type CategoryApiResponse = z.infer<typeof CategoryApiResponseSchema>

export type CategoryListItemApiResponse = z.infer<
  typeof CategoryListItemApiResponseSchema
>

export type ListCategoriesApiResponse = z.infer<
  typeof ListCategoriesApiResponseSchema
>

export type CategoryServiceCountApiResponse = z.infer<
  typeof CategoryServiceCountApiResponseSchema
>

export interface CategoriesQueryScope {
  userId?: string
  organizationId?: string | null
  establishmentId: string
}

export type CategoriesListFilters = Pick<
  ListCategoriesApiRequest,
  'name' | 'status'
>
