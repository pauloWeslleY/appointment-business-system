import { createListCollection } from '@chakra-ui/react'
import { useQuery } from '@tanstack/react-query'
import { parseAsInteger, parseAsString, useQueryStates } from 'nuqs'
import { useMemo } from 'react'

import { useAppSession } from '@/features/authentication/hooks/use-app-session'
import { categoryOptionsQueryOptions } from '@/features/categories/queries/category.query-options'
import { resolveCategoryColorPalette } from '@/features/categories/types/category-color.type'

export function useFilterServicesCategory(establishmentId: string) {
  const [servicesCategorySearch, setServicesCategorySearch] = useQueryStates(
    {
      category: parseAsString,
      page: parseAsInteger.withDefault(1),
    },
    { shallow: true },
  )
  const { data: session } = useAppSession()

  const {
    data: serviceCategoryOptions,
    isLoading: isLoadingServiceCategoryOptions,
  } = useQuery(
    categoryOptionsQueryOptions({
      userId: session?.user.id,
      organizationId: session?.session.activeOrganizationId,
      establishmentId,
    }),
  )

  const serviceCategoryCollection = useMemo(
    () =>
      createListCollection({
        items: (serviceCategoryOptions ?? []).map((serviceCategoryOption) => ({
          label: serviceCategoryOption.name,
          value: serviceCategoryOption.id,
          colorPalette: resolveCategoryColorPalette(
            serviceCategoryOption.color,
          ),
        })),
      }),
    [serviceCategoryOptions],
  )

  const selectedServiceCategoryIds = servicesCategorySearch.category
    ? [servicesCategorySearch.category]
    : []

  const changeServiceCategoryFilter = (selectedCategoryIds: string[]) => {
    const [selectedCategoryId] = selectedCategoryIds

    void setServicesCategorySearch({
      category: selectedCategoryId ?? null,
      page: 1,
    })
  }

  const clearServiceCategoryFilter = () => {
    void setServicesCategorySearch({ category: null, page: 1 })
  }

  return {
    serviceCategoryCollection,
    selectedServiceCategoryIds,
    isLoadingServiceCategoryOptions,
    changeServiceCategoryFilter,
    clearServiceCategoryFilter,
  }
}
