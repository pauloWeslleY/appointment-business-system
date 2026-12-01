import { useState } from 'react'

import type { CategoryListItemApiResponse } from '../types/category-api.type'
import { CategoryStatus } from '../types/category-status.type'
import { useChangeCategoryStatus } from './use-change-category-status'
import { useManageCategoryServices } from './use-manage-category-services'

export function useCategoryActions(category: CategoryListItemApiResponse) {
  const [isOpenDialogUpdateCategory, setIsOpenDialogUpdateCategory] =
    useState(false)
  const [isOpenDialogDeactivateCategory, setIsOpenDialogDeactivateCategory] =
    useState(false)
  const { activateCategory, isPendingChangeCategoryStatus } =
    useChangeCategoryStatus(category)
  const { manageCategoryServices } = useManageCategoryServices(category.id)

  const isCategoryActive = category.status === CategoryStatus.ACTIVE

  const openDialogUpdateCategory = () => {
    setIsOpenDialogUpdateCategory(true)
  }

  const openDialogDeactivateCategory = () => {
    setIsOpenDialogDeactivateCategory(true)
  }

  return {
    isCategoryActive,
    isOpenDialogUpdateCategory,
    isOpenDialogDeactivateCategory,
    isPendingChangeCategoryStatus,
    setIsOpenDialogUpdateCategory,
    setIsOpenDialogDeactivateCategory,
    openDialogUpdateCategory,
    openDialogDeactivateCategory,
    activateCategory,
    manageCategoryServices,
  }
}
