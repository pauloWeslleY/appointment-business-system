import { useLocation, useNavigate } from '@tanstack/react-router'

import { useMenuCollapse } from '@/shared/store/menu-collapse'

import type { EstablishmentSlugApiResponse } from '../types/get-establishment-api.response.type'

export function useEstablishmentLayout(
  establishment: EstablishmentSlugApiResponse,
) {
  const { pathname: currentPathname } = useLocation()
  const { collapsed: isEstablishmentMenuCollapsed } = useMenuCollapse()
  const navigate = useNavigate()

  const isEstablishmentRootPath =
    currentPathname === `/dashboard/${establishment.slug}`

  const navigateToEstablishmentMenuPath = (menuPath?: string) => {
    if (!menuPath?.includes('$slug')) {
      navigate({
        to: menuPath,
      })
      return
    }

    navigate({
      to: menuPath,
      params: {
        slug: establishment.slug,
      },
    })
  }

  const isEstablishmentMenuPathActive = (menuPath?: string) => {
    if (menuPath?.includes('$slug')) {
      const menuPathSuffix = menuPath.replace('/dashboard/$slug', '')
      return currentPathname.includes(menuPathSuffix)
    }

    return currentPathname.includes(menuPath ?? '')
  }

  return {
    isEstablishmentMenuCollapsed,
    isEstablishmentRootPath,
    isEstablishmentMenuPathActive,
    navigateToEstablishmentMenuPath,
  }
}
