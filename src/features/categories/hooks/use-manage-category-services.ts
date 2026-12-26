import { useNavigate } from '@tanstack/react-router'

import { useCategoryContext } from './use-category-context'

export function useManageCategoryServices(categoryId: string) {
  const { establishment } = useCategoryContext()
  const navigate = useNavigate()

  const manageCategoryServices = () => {
    void navigate({
      to: '/dashboard/$slug/services',
      params: { slug: establishment.slug },
      search: { category: categoryId },
    })
  }

  return { manageCategoryServices }
}
