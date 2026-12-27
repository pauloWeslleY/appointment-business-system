import { type SeparatorProps, useBreakpointValue } from '@chakra-ui/react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useMemo } from 'react'

import { establishmentQueryKeys } from '@/features/establishment/queries/establishment.query-key'
import type { EstablishmentOrganizationProfileApiResponse } from '@/features/establishment/types/get-establishment-api.response.type'
import { validateOpeningHoursEstablishment } from '@/features/establishment/utils/validate-opening-hours-establishment'
import { organizationProfileSummaryQueryOptions } from '@/features/organization-profile/queries/organization-profile-query-options'

export function useStatsEstablishments() {
  const { data: organizationProfile } = useQuery(
    organizationProfileSummaryQueryOptions(),
  )
  const queryClient = useQueryClient()

  const establishmentsByOrganization = queryClient.getQueryData<
    EstablishmentOrganizationProfileApiResponse[]
  >(establishmentQueryKeys.organization(organizationProfile?.organizationId))

  const separatorOrientation = useBreakpointValue<
    SeparatorProps['orientation']
  >({
    base: 'horizontal',
    md: 'vertical',
  })

  const establishmentStats = useMemo(() => {
    const establishments = establishmentsByOrganization ?? []
    const totalEstablishments = establishments.length

    const openEstablishments = establishments.filter((establishment) => {
      return validateOpeningHoursEstablishment(establishment).establishmentOpen
    })

    const openingEstablishments = openEstablishments.length ?? 0
    const closedEstablishments = totalEstablishments - openingEstablishments

    return {
      total: totalEstablishments,
      totalOpening: openingEstablishments,
      totalClosed: closedEstablishments,
    }
  }, [establishmentsByOrganization])

  return {
    establishmentStats,
    separatorOrientation,
  }
}
