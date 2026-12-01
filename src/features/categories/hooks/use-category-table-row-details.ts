import { useQuery } from '@tanstack/react-query'

import { useAppSession } from '@/features/authentication/hooks/use-app-session'

import { categoryServiceCountQueryOptions } from '../queries/category.query-options'
import { useCategoryContext } from './use-category-context'

export function useCategoryTableRowDetails(categoryId: string) {
  const { establishment } = useCategoryContext()
  const { data: session } = useAppSession()

  const {
    data: categoryServiceCount,
    isPending: isLoadingCategoryServiceCount,
    error: categoryServiceCountError,
    refetch: refetchCategoryServiceCount,
  } = useQuery(
    categoryServiceCountQueryOptions(
      {
        userId: session?.user.id,
        organizationId: session?.session.activeOrganizationId,
        establishmentId: establishment.id,
      },
      categoryId,
    ),
  )

  const categoryServiceCountItems = [
    {
      label: 'Total de serviços',
      value: categoryServiceCount?.totalServices ?? 0,
      colorPalette: 'secondary',
    },
    {
      label: 'Serviços ativos',
      value: categoryServiceCount?.activeServices ?? 0,
      colorPalette: 'green',
    },
    {
      label: 'Serviços inativos',
      value: categoryServiceCount?.inactiveServices ?? 0,
      colorPalette: 'red',
    },
  ]

  const retryCategoryServiceCount = () => {
    void refetchCategoryServiceCount()
  }

  return {
    categoryServiceCountItems,
    isLoadingCategoryServiceCount,
    categoryServiceCountError,
    retryCategoryServiceCount,
  }
}
