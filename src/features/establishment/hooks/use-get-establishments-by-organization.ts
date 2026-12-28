import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'

import { useAppSession } from '@/features/authentication/hooks/use-app-session'

import { establishmentByOrganizationQueryOptions } from '../queries/establishment.query-options'
import { toEstablishmentOpeningFilter } from '../types/establishment-opening-filter.type'
import type { EstablishmentOrganizationProfileApiResponse } from '../types/get-establishment-api.response.type'
import { validateOpeningHoursEstablishment } from '../utils/validate-opening-hours-establishment'

export function useGetEstablishmentsByOrganization(
  searchTerm?: string,
  openingFilter?: string,
  statusFilter?: string,
) {
  const {
    data: appSession,
    error: appSessionError,
    isPending: isLoadingAppSession,
  } = useAppSession()
  const {
    data: establishments = [],
    error: errorEstablishments,
    isLoading: isLoadingEstablishments,
  } = useQuery(
    establishmentByOrganizationQueryOptions(
      appSession?.session.activeOrganizationId ?? undefined,
    ),
  )

  const errorGetEstablishments = appSessionError ?? errorEstablishments
  const isLoadingGetEstablishments =
    isLoadingAppSession || isLoadingEstablishments

  const filteredEstablishments = useMemo<
    EstablishmentOrganizationProfileApiResponse[]
  >(() => {
    const matchesSearchTerm = (establishmentSearchValue: string) =>
      establishmentSearchValue
        .toLowerCase()
        .includes(searchTerm?.toLowerCase() ?? '')

    const matchesOpeningFilter = (
      establishment: EstablishmentOrganizationProfileApiResponse,
    ) => {
      if (!openingFilter) {
        return true
      }

      const { establishmentOpen } =
        validateOpeningHoursEstablishment(establishment)

      return toEstablishmentOpeningFilter(establishmentOpen) === openingFilter
    }

    const selectedEstablishmentStatuses = new Set(
      statusFilter?.split(',') ?? [],
    )

    return establishments.filter((establishment) => {
      const matchesNameOrDescription =
        matchesSearchTerm(establishment.name) ||
        matchesSearchTerm(establishment.description)

      const matchesStatus =
        !statusFilter || selectedEstablishmentStatuses.has(establishment.status)
      const matchesOpening = matchesOpeningFilter(establishment)

      return matchesNameOrDescription && matchesOpening && matchesStatus
    })
  }, [establishments, searchTerm, openingFilter, statusFilter])

  return {
    establishments,
    filteredEstablishments,
    errorGetEstablishments,
    isLoadingGetEstablishments,
  }
}
