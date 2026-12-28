import { createListCollection, useMenu } from '@chakra-ui/react'
import { useIsFetching, useQuery } from '@tanstack/react-query'
import { useNavigate, useParams } from '@tanstack/react-router'
import { useMemo } from 'react'

import { establishmentQueryKeys } from '@/features/establishment/queries/establishment.query-key'
import { establishmentByOrganizationQueryOptions } from '@/features/establishment/queries/establishment.query-options'

export function useMenuSelectEstablishment(organizationId?: string) {
  const {
    data: establishments = [],
    error: errorEstablishments,
    isLoading: isLoadingEstablishmentsByOrganization,
  } = useQuery(establishmentByOrganizationQueryOptions(organizationId))
  const navigate = useNavigate()

  const activeEstablishmentSlug = useParams({
    from: '/_app/_authenticated/dashboard/$slug',
    select: (dashboardParams) => dashboardParams.slug,
  })

  const establishmentDetailsFetchCount = useIsFetching({
    queryKey: establishmentQueryKeys.adminSlug(activeEstablishmentSlug),
  })

  const menuSelectEstablishment = useMenu({
    onSelect: ({ value: selectedEstablishmentSlug }) => {
      if (
        selectedEstablishmentSlug.trim() === '' ||
        selectedEstablishmentSlug === activeEstablishmentSlug
      ) {
        return
      }

      void navigate({
        to: '/dashboard/$slug/overview',
        params: {
          slug: selectedEstablishmentSlug,
        },
        search: (currentDashboardSearch) => ({
          ...currentDashboardSearch,
        }),
      })
    },
  })

  const { establishment, organizationEstablishmentOptions } = useMemo(() => {
    const organizationEstablishmentOptions = createListCollection({
      items: establishments,
      itemToString: (establishment) => establishment.name,
      itemToValue: (establishment) => establishment.slug,
    })

    const establishmentInfo = establishments.find(
      (establishment) => establishment.slug === activeEstablishmentSlug,
    )

    const establishment = establishmentInfo ?? establishments[0]

    return {
      establishment,
      organizationEstablishmentOptions,
    }
  }, [establishments, activeEstablishmentSlug])

  const isLoadingEstablishments =
    establishmentDetailsFetchCount > 0 || isLoadingEstablishmentsByOrganization

  return {
    establishment,
    menuSelectEstablishment,
    errorEstablishments,
    isLoadingEstablishments,
    organizationEstablishmentOptions,
  }
}
