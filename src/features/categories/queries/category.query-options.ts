import {
  infiniteQueryOptions,
  queryOptions,
  skipToken,
} from '@tanstack/react-query'

import {
  getCategoryByIdService,
  getCategoryServiceCountService,
  listCategoriesService,
} from '../services/category.service'
import type {
  CategoriesListFilters,
  CategoriesQueryScope,
} from '../types/category-api.type'
import { CategoryStatus } from '../types/category-status.type'
import { categoryQueryKeys } from './category.query-key'

export function categoriesListQueryOptions(
  categoriesScope: CategoriesQueryScope,
  categoriesListFilters: CategoriesListFilters,
) {
  const { userId, organizationId, establishmentId } = categoriesScope

  async function listAllCategoriesService(
    pageParam: number,
    signal: AbortSignal,
  ) {
    return await listCategoriesService(
      {
        establishmentId,
        page: pageParam,
        pageSize: 5,
        ...categoriesListFilters,
      },
      signal,
    )
  }

  return infiniteQueryOptions({
    queryKey: categoryQueryKeys.list(categoriesScope, categoriesListFilters),
    queryFn:
      userId && organizationId
        ? ({ pageParam, signal }) => listAllCategoriesService(pageParam, signal)
        : skipToken,
    initialPageParam: 1,
    getNextPageParam: (categoriesPage) => {
      const loadedCategoriesCount =
        categoriesPage.page * categoriesPage.pageSize
      const hasMoreCategories = loadedCategoriesCount < categoriesPage.total

      if (!hasMoreCategories) {
        return undefined
      }

      return categoriesPage.page + 1
    },
  })
}

export function categoryOptionsQueryOptions(
  categoriesScope: CategoriesQueryScope,
) {
  const { userId, organizationId, establishmentId } = categoriesScope

  return queryOptions({
    queryKey: categoryQueryKeys.options(categoriesScope),
    queryFn:
      userId && organizationId
        ? ({ signal }) =>
            listCategoriesService(
              { establishmentId, page: 1, pageSize: 100 },
              signal,
            )
        : skipToken,
    select: (categoriesPage) => categoriesPage.categories,
  })
}

export function activeCategoryOptionsQueryOptions(
  categoriesScope: CategoriesQueryScope,
) {
  const { userId, organizationId, establishmentId } = categoriesScope

  return queryOptions({
    queryKey: categoryQueryKeys.activeOptions(categoriesScope),
    queryFn:
      userId && organizationId
        ? ({ signal }) =>
            listCategoriesService(
              {
                establishmentId,
                page: 1,
                pageSize: 100,
                status: CategoryStatus.ACTIVE,
              },
              signal,
            )
        : skipToken,
    select: (categoriesPage) => categoriesPage.categories,
  })
}

export function categoryDetailsQueryOptions(
  categoriesScope: CategoriesQueryScope,
  categoryId: string | null,
) {
  const { userId, organizationId, establishmentId } = categoriesScope

  return queryOptions({
    queryKey: categoryQueryKeys.details(categoriesScope, categoryId),
    queryFn:
      userId && organizationId && categoryId
        ? ({ signal }) =>
            getCategoryByIdService({ establishmentId, categoryId }, signal)
        : skipToken,
  })
}

export function categoryServiceCountQueryOptions(
  categoriesScope: CategoriesQueryScope,
  categoryId: string,
) {
  const { userId, organizationId, establishmentId } = categoriesScope

  return queryOptions({
    queryKey: categoryQueryKeys.serviceCount(categoriesScope, categoryId),
    queryFn:
      userId && organizationId
        ? ({ signal }) =>
            getCategoryServiceCountService(
              { establishmentId, categoryId },
              signal,
            )
        : skipToken,
  })
}
