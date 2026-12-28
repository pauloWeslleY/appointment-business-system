import { createListCollection, type ListCollection } from '@chakra-ui/react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate, useParams } from '@tanstack/react-router'
import { useMemo } from 'react'

import { establishmentByOrganizationQueryOptions } from '../queries/establishment.query-options'

export function useSelectEstablishmentsByOrganization(organizationId?: string) {
  const activeEstablishmentSlug = useParams({
    from: '/_app/_authenticated/dashboard/$slug',
    select: (dashboardParams) => dashboardParams.slug,
  })

  const navigate = useNavigate()

  const {
    data: establishments = [],
    error: errorEstablishments,
    isLoading: isLoadingEstablishments,
  } = useQuery({
    ...establishmentByOrganizationQueryOptions(organizationId),
    select: (organizationEstablishments) =>
      (organizationEstablishments ?? []).map((establishment) => ({
        id: establishment.id,
        name: establishment.name,
        slug: establishment.slug,
      })),
  })

  const { selectedEstablishmentSlug, organizationEstablishmentOptions } =
    useMemo<{
      organizationEstablishmentOptions: ListCollection<{
        id: string
        name: string
        slug: string
      }>
      selectedEstablishmentSlug: string | null
    }>(() => {
      const organizationEstablishmentOptions = createListCollection({
        items: establishments,
        itemToString: (establishment) => establishment.name,
        itemToValue: (establishment) => establishment.slug,
      })

      const selectedEstablishment = organizationEstablishmentOptions.items.find(
        (establishment) => establishment.slug === activeEstablishmentSlug,
      )

      const selectedEstablishmentSlug = selectedEstablishment?.slug ?? null

      return {
        organizationEstablishmentOptions,
        selectedEstablishmentSlug,
      }
    }, [establishments, activeEstablishmentSlug])

  const selectOrganizationEstablishment = async (
    selectedEstablishmentSlugs: string[],
  ) => {
    if (selectedEstablishmentSlugs.length === 0) {
      return
    }

    navigate({
      to: '/dashboard/$slug/overview',
      params: {
        slug: selectedEstablishmentSlugs[0],
      },
      search: (currentDashboardSearch) => ({
        ...currentDashboardSearch,
      }),
    })
  }

  return {
    isLoadingEstablishments,
    errorEstablishments,
    selectedEstablishmentSlug,
    organizationEstablishmentOptions,
    selectOrganizationEstablishment,
  }
}
