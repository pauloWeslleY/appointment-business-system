import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import {
  parseAsBoolean,
  parseAsStringEnum,
  useQueryState,
  useQueryStates,
} from 'nuqs'
import { useDeferredValue, useMemo } from 'react'

import { useAppSession } from '@/features/authentication/hooks/use-app-session'

import { categoriesListQueryOptions } from '../queries/category.query-options'
import type { ListCategoriesApiResponse } from '../types/category-api.type'
import {
  CATEGORY_STATUS_FILTERS,
  CategoryStatusFilter,
  type CategoryStatusFilterValue,
  resolveCategoryStatusFilter,
} from '../types/category-status.type'
import { CategoryViewMode } from '../types/category-view-mode.type'
import { useCategoryViewMode } from './use-category-view-mode'

const categoriesRoute = getRouteApi(
  '/_app/_authenticated/dashboard/$slug/categories/',
)

export function useCategoriesPage(establishmentId: string) {
  const [categoriesSearch, setCategoriesSearch] = useQueryStates(
    {
      status: parseAsStringEnum(CATEGORY_STATUS_FILTERS).withDefault(
        CategoryStatusFilter.ALL,
      ),
    },
    {
      shallow: true,
    },
  )
  const [isOpenDialogCreateCategory, setIsOpenDialogCreateCategory] =
    useQueryState(
      'is_open_dialog_create_category',
      parseAsBoolean.withDefault(false).withOptions({
        shallow: true,
      }),
    )
  const { q: categoriesSearchTerm = '' } = categoriesRoute.useSearch()
  const { queryClient } = categoriesRoute.useRouteContext()
  const { data: session } = useAppSession()
  const { categoryViewMode, changeCategoryViewMode } = useCategoryViewMode()
  const deferredCategoryViewMode = useDeferredValue(categoryViewMode)

  const categoryStatusFilter = categoriesSearch.status
  const trimmedCategoriesSearch = categoriesSearchTerm.trim()

  const categoriesListOptions = categoriesListQueryOptions(
    {
      userId: session?.user.id,
      organizationId: session?.session.activeOrganizationId,
      establishmentId,
    },
    {
      name:
        trimmedCategoriesSearch.length > 0
          ? trimmedCategoriesSearch
          : undefined,
      status: resolveCategoryStatusFilter(categoryStatusFilter),
    },
  )

  const {
    data: categoriesPagesData,
    error: categoriesError,
    isLoading: isLoadingCategories,
    hasNextPage: hasMoreCategories,
    isFetchingNextPage: isLoadingMoreCategories,
    fetchNextPage: fetchNextCategoriesPage,
    refetch: refetchCategories,
  } = useInfiniteQuery({
    ...categoriesListOptions,
    placeholderData: keepPreviousData,
  })

  const { categories, totalCategories } = useMemo(() => {
    if (!categoriesPagesData) {
      return {
        categories: [],
        totalCategories: 0,
      }
    }

    const listCategoriesOrdering = (
      categories: ListCategoriesApiResponse['categories'],
    ) => {
      return categories.toSorted((a, b) =>
        a.name.localeCompare(b.name, 'pt-BR', {
          sensitivity: 'base',
        }),
      )
    }

    return {
      categories: categoriesPagesData.pages.flatMap((categoriesPage) =>
        listCategoriesOrdering(categoriesPage.categories),
      ),
      totalCategories: categoriesPagesData.pages[0]?.total ?? 0,
    }
  }, [categoriesPagesData])

  const isCategoriesTableViewMode =
    deferredCategoryViewMode === CategoryViewMode.TABLE

  const categoriesScopeKey = `${session?.user.id ?? ''}:${session?.session.activeOrganizationId ?? ''}:${establishmentId}`

  const changeCategoryStatusFilter = (
    selectedCategoryStatusFilter: CategoryStatusFilterValue,
  ) => {
    void setCategoriesSearch({
      status: selectedCategoryStatusFilter,
    })
  }

  const loadMoreCategories = () => {
    void fetchNextCategoriesPage()
  }

  const retryCategories = () => {
    void refetchCategories()
  }

  const handleResetCategories = () => {
    queryClient.setQueryData(
      categoriesListOptions.queryKey,
      (categoriesPage) => {
        if (!categoriesPage) {
          return categoriesPage
        }

        return {
          pages: categoriesPage.pages.slice(0, 1),
          pageParams: categoriesPage.pageParams.slice(0, 1),
        }
      },
    )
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
    categoryStatusFilter,
    categoryViewMode,
    isCategoriesTableViewMode,
    isOpenDialogCreateCategory,
    changeCategoryStatusFilter,
    changeCategoryViewMode,
    loadMoreCategories,
    retryCategories,
    handleResetCategories,
    openDialogCreateCategory,
    setIsOpenDialogCreateCategory,
  }
}
