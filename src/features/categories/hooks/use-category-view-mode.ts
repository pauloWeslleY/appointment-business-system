import { parseAsStringEnum, useQueryState } from 'nuqs'

import {
  CategoryViewMode,
  type CategoryViewModeType,
} from '../types/category-view-mode.type'

export function useCategoryViewMode() {
  const [categoryViewMode, setCategoryViewModeSearch] = useQueryState(
    'view',
    parseAsStringEnum(Object.values(CategoryViewMode))
      .withDefault(CategoryViewMode.CARD)
      .withOptions({ shallow: true }),
  )

  const changeCategoryViewMode = (selectedViewMode: CategoryViewModeType) => {
    setCategoryViewModeSearch(selectedViewMode)
  }

  return {
    categoryViewMode,
    changeCategoryViewMode,
  }
}
