import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query'
import { parseAsString, parseAsStringEnum, useQueryStates } from 'nuqs'
import { useState } from 'react'

import { useAppSession } from '@/features/authentication/hooks/use-app-session'
import { useDebouncedSearch } from '@/shared/hooks/use-debounced-search'

import { categoriesListQueryOptions } from '../queries/category.query-options'
import {
  CATEGORY_STATUS_FILTERS,
  CategoryStatusFilter,
  type CategoryStatusFilterValue,
  resolveCategoryStatusFilter,
} from '../types/category-status.type'
import { CategoryViewMode } from '../types/category-view-mode.type'
import { useCategoryViewMode } from './use-category-view-mode'

export function useCategoriesPage(establishmentId: string) {
  const [categoriesSearch, setCategoriesSearch] = useQueryStates(
    {
      q: parseAsString.withDefault(''),
      status: parseAsStringEnum(CATEGORY_STATUS_FILTERS).withDefault(
        CategoryStatusFilter.ALL,
      ),
    },
    { shallow: true },
  )
  const [isOpenDialogCreateCategory, setIsOpenDialogCreateCategory] =
    useState(false)
  const { data: session } = useAppSession()
  const debouncedCategoriesSearch = useDebouncedSearch(categoriesSearch.q)
  const { categoryViewMode, changeCategoryViewMode } = useCategoryViewMode()

  const categoriesScope = {
    userId: session?.user.id,
    organizationId: session?.session.activeOrganizationId,
    establishmentId,
  }
  const trimmedCategoriesSearch = debouncedCategoriesSearch.trim()
  const hasCategoriesSearch = trimmedCategoriesSearch.length > 0
  const categoriesListFilters = {
    name: hasCategoriesSearch ? trimmedCategoriesSearch : undefined,
    status: resolveCategoryStatusFilter(categoriesSearch.status),
  }

  const {
    data: categoriesPagesData,
    error: categoriesError,
    isLoading: isLoadingCategories,
    hasNextPage: hasMoreCategories,
    isFetchingNextPage: isLoadingMoreCategories,
    fetchNextPage: fetchNextCategoriesPage,
    refetch: refetchCategories,
  } = useInfiniteQuery({
    ...categoriesListQueryOptions(categoriesScope, categoriesListFilters),
    enabled: debouncedCategoriesSearch === categoriesSearch.q,
    placeholderData: keepPreviousData,
  })

  const categories =
    categoriesPagesData?.pages.flatMap(
      (categoriesPage) => categoriesPage.categories,
    ) ?? []
  const totalCategories = categoriesPagesData?.pages[0]?.total ?? 0
  const isCategoriesTableViewMode = categoryViewMode === CategoryViewMode.TABLE
  const categoriesScopeKey = `${session?.user.id ?? ''}:${session?.session.activeOrganizationId ?? ''}:${establishmentId}`

  const changeCategoryStatusFilter = (
    selectedCategoryStatusFilter: CategoryStatusFilterValue,
  ) => {
    void setCategoriesSearch({ status: selectedCategoryStatusFilter })
  }

  const loadMoreCategories = () => {
    void fetchNextCategoriesPage()
  }

  const retryCategories = () => {
    void refetchCategories()
  }

  const openDialogCreateCategory = () => {
    setIsOpenDialogCreateCategory(true)
  }

  return {
    categories,
    totalCategories,
    categoriesError,
    isLoadingCategories,
    hasMoreCategories,
    isLoadingMoreCategories,
    categoriesScopeKey,
    categoryStatusFilter: categoriesSearch.status,
    categoryViewMode,
    isCategoriesTableViewMode,
    isOpenDialogCreateCategory,
    changeCategoryStatusFilter,
    changeCategoryViewMode,
    loadMoreCategories,
    retryCategories,
    openDialogCreateCategory,
    setIsOpenDialogCreateCategory,
  }
}
