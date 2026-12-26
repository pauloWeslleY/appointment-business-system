import { useMutation } from '@tanstack/react-query'

import { toaster } from '@/components/ui/toaster'

import { categoryMutationOptions } from '../queries/category.mutation-options'
import type {
  CategoryApiResponse,
  CategoryListItemApiResponse,
} from '../types/category-api.type'
import { CategoryStatus } from '../types/category-status.type'
import { useCategoryContext } from './use-category-context'

function resolveCategoryStatusChangedTitle(
  changedCategory: CategoryApiResponse,
) {
  if (changedCategory.status === CategoryStatus.ACTIVE) {
    return 'Categoria ativada com sucesso'
  }

  return 'Categoria desativada com sucesso'
}

export function useChangeCategoryStatus(
  category: CategoryListItemApiResponse,
  onCategoryStatusChanged?: () => void,
) {
  const {
    establishment,
    isActiveOrganizationChanged,
    notifyActiveOrganizationChanged,
  } = useCategoryContext()

  const changeCategoryStatusMutationOptions = categoryMutationOptions.status()
  const {
    mutate: changeCategoryStatus,
    isPending: isPendingChangeCategoryStatus,
  } = useMutation({
    ...changeCategoryStatusMutationOptions,
    onSuccess: async (...changeCategoryStatusSuccessParams) => {
      await changeCategoryStatusMutationOptions.onSuccess?.(
        ...changeCategoryStatusSuccessParams,
      )

      const [changedCategory] = changeCategoryStatusSuccessParams

      toaster.success({
        title: resolveCategoryStatusChangedTitle(changedCategory),
      })
      onCategoryStatusChanged?.()
    },
    onError: (changeCategoryStatusError) => {
      toaster.error({
        title: 'Erro ao alterar o status da categoria',
        description: changeCategoryStatusError.message,
      })
    },
  })

  const submitCategoryStatus = (nextCategoryStatus: boolean) => {
    if (isPendingChangeCategoryStatus) {
      return
    }

    if (isActiveOrganizationChanged) {
      notifyActiveOrganizationChanged()

      return
    }

    changeCategoryStatus({
      establishmentId: establishment.id,
      categoryId: category.id,
      status: nextCategoryStatus,
    })
  }

  const activateCategory = () => {
    submitCategoryStatus(CategoryStatus.ACTIVE)
  }

  const deactivateCategory = () => {
    submitCategoryStatus(CategoryStatus.INACTIVE)
  }

  return {
    activateCategory,
    deactivateCategory,
    isPendingChangeCategoryStatus,
  }
}
