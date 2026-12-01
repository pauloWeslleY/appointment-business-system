import { httpDependencies } from '@/shared/factory/http-dependencies'
import { HttpMethod } from '@/shared/protocols'

import {
  CategoryScopeApiRequestSchema,
  ChangeCategoryStatusApiRequestSchema,
  ChangeCategoryVisibilityApiRequestSchema,
  CreateCategoryApiRequestSchema,
  ListCategoriesApiRequestSchema,
  UpdateCategoryApiRequestSchema,
} from '../schemas/category-api-request.schema'
import {
  CategoryApiResponseSchema,
  CategoryServiceCountApiResponseSchema,
  ListCategoriesApiResponseSchema,
} from '../schemas/category-api-response.schema'
import type {
  CategoryApiResponse,
  CategoryScopeApiRequest,
  CategoryServiceCountApiResponse,
  ChangeCategoryStatusApiRequest,
  ChangeCategoryVisibilityApiRequest,
  CreateCategoryApiRequest,
  ListCategoriesApiRequest,
  ListCategoriesApiResponse,
  UpdateCategoryApiRequest,
} from '../types/category-api.type'

export async function listCategoriesService(
  input: ListCategoriesApiRequest,
  signal?: AbortSignal,
): Promise<ListCategoriesApiResponse> {
  const { establishmentId, ...params } =
    ListCategoriesApiRequestSchema.parse(input)
  const { api, validate } = httpDependencies<ListCategoriesApiResponse>()
  const response = await api.request({
    method: HttpMethod.GET,
    url: `/admin/categories/establishment/${establishmentId}`,
    params,
    signal,
  })

  return ListCategoriesApiResponseSchema.parse(validate.errors(response))
}

export async function getCategoryByIdService(
  input: CategoryScopeApiRequest,
  signal?: AbortSignal,
): Promise<CategoryApiResponse> {
  const { establishmentId, categoryId } =
    CategoryScopeApiRequestSchema.parse(input)
  const { api, validate } = httpDependencies<CategoryApiResponse>()
  const response = await api.request({
    method: HttpMethod.GET,
    url: `/admin/categories/establishment/${establishmentId}/${categoryId}`,
    signal,
  })

  return CategoryApiResponseSchema.parse(validate.errors(response))
}

export async function getCategoryServiceCountService(
  input: CategoryScopeApiRequest,
  signal?: AbortSignal,
): Promise<CategoryServiceCountApiResponse> {
  const { establishmentId, categoryId } =
    CategoryScopeApiRequestSchema.parse(input)
  const { api, validate } = httpDependencies<CategoryServiceCountApiResponse>()
  const response = await api.request({
    method: HttpMethod.GET,
    url: `/admin/categories/establishment/${establishmentId}/${categoryId}/service-count`,
    signal,
  })

  return CategoryServiceCountApiResponseSchema.parse(validate.errors(response))
}

export async function createCategoryService(
  input: CreateCategoryApiRequest,
): Promise<CategoryApiResponse> {
  const { establishmentId, ...body } =
    CreateCategoryApiRequestSchema.parse(input)
  const { api, validate } = httpDependencies<CategoryApiResponse>()
  const response = await api.request({
    method: HttpMethod.POST,
    url: `/admin/categories/establishment/${establishmentId}`,
    body,
  })

  return CategoryApiResponseSchema.parse(validate.errors(response))
}

export async function updateCategoryService(
  input: UpdateCategoryApiRequest,
): Promise<CategoryApiResponse> {
  const { establishmentId, categoryId, ...body } =
    UpdateCategoryApiRequestSchema.parse(input)
  const { api, validate } = httpDependencies<CategoryApiResponse>()
  const response = await api.request({
    method: HttpMethod.PATCH,
    url: `/admin/categories/establishment/${establishmentId}/${categoryId}`,
    body,
  })

  return CategoryApiResponseSchema.parse(validate.errors(response))
}

export async function changeCategoryStatusService(
  input: ChangeCategoryStatusApiRequest,
): Promise<CategoryApiResponse> {
  const { establishmentId, categoryId, ...body } =
    ChangeCategoryStatusApiRequestSchema.parse(input)
  const { api, validate } = httpDependencies<CategoryApiResponse>()
  const response = await api.request({
    method: HttpMethod.PATCH,
    url: `/admin/categories/establishment/${establishmentId}/${categoryId}/status`,
    body,
  })

  return CategoryApiResponseSchema.parse(validate.errors(response))
}

export async function changeCategoryVisibilityService(
  input: ChangeCategoryVisibilityApiRequest,
): Promise<CategoryApiResponse> {
  const { establishmentId, categoryId, ...body } =
    ChangeCategoryVisibilityApiRequestSchema.parse(input)
  const { api, validate } = httpDependencies<CategoryApiResponse>()
  const response = await api.request({
    method: HttpMethod.PATCH,
    url: `/admin/categories/establishment/${establishmentId}/${categoryId}/visibility`,
    body,
  })

  return CategoryApiResponseSchema.parse(validate.errors(response))
}
