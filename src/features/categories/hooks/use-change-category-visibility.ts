import { useMutation } from '@tanstack/react-query'

import { toaster } from '@/components/ui/toaster'

import { categoryMutationOptions } from '../queries/category.mutation-options'
import type { CategoryListItemApiResponse } from '../types/category-api.type'
import { useCategoryContext } from './use-category-context'

export function useChangeCategoryVisibility(
  category: CategoryListItemApiResponse,
) {
  const {
    establishment,
    isActiveOrganizationChanged,
    notifyActiveOrganizationChanged,
  } = useCategoryContext()

  const changeCategoryVisibilityMutationOptions =
    categoryMutationOptions.visibility()
  const {
    mutate: changeCategoryVisibility,
    isPending: isPendingChangeCategoryVisibility,
  } = useMutation({
    ...changeCategoryVisibilityMutationOptions,
    onSuccess: async (...changeCategoryVisibilitySuccessParams) => {
      await changeCategoryVisibilityMutationOptions.onSuccess?.(
        ...changeCategoryVisibilitySuccessParams,
      )

      toaster.success({
        title: 'Visibilidade da categoria atualizada com sucesso',
      })
    },
    onError: (changeCategoryVisibilityError) => {
      toaster.error({
        title: 'Erro ao alterar a visibilidade da categoria',
        description: changeCategoryVisibilityError.message,
      })
    },
  })

  const submitCategoryVisibility = (nextCategoryVisibility: boolean) => {
    if (isPendingChangeCategoryVisibility) {
      return
    }

    if (isActiveOrganizationChanged) {
      notifyActiveOrganizationChanged()

      return
    }

    changeCategoryVisibility({
      establishmentId: establishment.id,
      categoryId: category.id,
      isVisible: nextCategoryVisibility,
    })
  }

  return {
    submitCategoryVisibility,
    isPendingChangeCategoryVisibility,
  }
}
