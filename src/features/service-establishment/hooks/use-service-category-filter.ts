import { useQuery } from '@tanstack/react-query'
import { parseAsInteger, parseAsString, useQueryStates } from 'nuqs'

import { useAppSession } from '@/features/authentication/hooks/use-app-session'
import { categoryDetailsQueryOptions } from '@/features/categories/queries/category.query-options'
import { resolveCategoryColorPalette } from '@/features/categories/types/category-color.type'

function resolveServiceCategoryFilterName(
  categoryName: string | undefined,
  isLoadingServiceCategoryFilter: boolean,
) {
  if (categoryName) {
    return categoryName
  }

  if (isLoadingServiceCategoryFilter) {
    return 'Carregando...'
  }

  return 'Categoria não encontrada'
}

export function useServiceCategoryFilter(establishmentId: string) {
  const [servicesCategorySearch, setServicesCategorySearch] = useQueryStates(
    {
      category: parseAsString,
      page: parseAsInteger.withDefault(1),
    },
    { shallow: true },
  )
  const { data: session } = useAppSession()

  const { data: serviceCategory, isLoading: isLoadingServiceCategoryFilter } =
    useQuery(
      categoryDetailsQueryOptions(
        {
          userId: session?.user.id,
          organizationId: session?.session.activeOrganizationId,
          establishmentId,
        },
        servicesCategorySearch.category,
      ),
    )

  const hasServiceCategoryFilter = servicesCategorySearch.category !== null
  const serviceCategoryFilterName = resolveServiceCategoryFilterName(
    serviceCategory?.name,
    isLoadingServiceCategoryFilter,
  )

  const serviceCategoryFilterColorPalette = resolveCategoryColorPalette(
    serviceCategory?.color ?? null,
  )

  const clearServiceCategoryFilter = () => {
    void setServicesCategorySearch({ category: null, page: 1 })
  }

  return {
    hasServiceCategoryFilter,
    serviceCategoryFilterName,
    serviceCategoryFilterColorPalette,
    clearServiceCategoryFilter,
  }
}
