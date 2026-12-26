import { useReducedMotion } from 'motion/react'
import { useState } from 'react'

import type { CategoryListItemApiResponse } from '../types/category-api.type'

export function useTableCategories(categories: CategoryListItemApiResponse[]) {
  const [expandedCategoryId, setExpandedCategoryId] = useState<string | null>(
    null,
  )
  const shouldReduceCategoryDetailsMotion = useReducedMotion()

  const categoryTableColumns = [
    'Categoria',
    'Serviços',
    'Duração',
    'Preço',
    'Status',
    'Visível ao cliente',
  ]
  const categoryDetailsColumnSpan = categoryTableColumns.length + 2
  const categoryDetailsAnimationDuration = shouldReduceCategoryDetailsMotion
    ? 0
    : 0.3

  const categoryTableRows = categories.map((category) => ({
    category,
    categoryDetailsId: `category-details-${category.id}`,
    isCategoryExpanded: expandedCategoryId === category.id,
  }))

  const toggleCategoryDetails = (categoryId: string) => {
    setExpandedCategoryId((currentExpandedCategoryId) =>
      currentExpandedCategoryId === categoryId ? null : categoryId,
    )
  }

  return {
    categoryTableColumns,
    categoryDetailsColumnSpan,
    categoryDetailsAnimationDuration,
    categoryTableRows,
    toggleCategoryDetails,
  }
}
