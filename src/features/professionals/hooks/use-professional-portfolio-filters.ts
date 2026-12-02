import { createListCollection } from '@chakra-ui/react'
import { getRouteApi } from '@tanstack/react-router'
import { parseAsInteger, parseAsString, useQueryStates } from 'nuqs'
import { useMemo } from 'react'

import { appointmentRangeBoundary } from '@/features/appointment/helpers/appointment-date'
import { useGetServiceByEstablishment } from '@/features/service-establishment/hooks/use-get-service-by-establishment'

import type { ProfessionalPortfolioListFilters } from '../types/professional-portfolio-api.type'

const establishmentDashboardRoute = getRouteApi(
  '/_app/_authenticated/dashboard/$slug',
)
const professionalPortfolioRoute = getRouteApi(
  '/_app/_authenticated/dashboard/$slug/professionals/_pages/$professionalId/',
)

export function useProfessionalPortfolioFilters() {
  const [, setProfessionalPortfolioFiltersSearch] = useQueryStates(
    {
      service_id: parseAsString,
      from: parseAsString,
      to: parseAsString,
      page: parseAsInteger,
    },
    { shallow: true },
  )
  const {
    service_id: professionalPortfolioServiceId,
    from: professionalPortfolioPeriodFrom,
    to: professionalPortfolioPeriodTo,
  } = professionalPortfolioRoute.useSearch()
  const { establishment } = establishmentDashboardRoute.useLoaderData()

  const { data: establishmentServices, isLoading: isLoadingPortfolioServices } =
    useGetServiceByEstablishment(establishment.id)

  const professionalPortfolioServicesCollection = useMemo(
    () =>
      createListCollection({
        items: (establishmentServices ?? []).map((establishmentService) => ({
          value: establishmentService.id,
          label: establishmentService.name,
        })),
      }),
    [establishmentServices],
  )
  const professionalPortfolioServicePlaceholder = isLoadingPortfolioServices
    ? 'Carregando serviços...'
    : 'Todos os serviços'
  const selectedProfessionalPortfolioServiceIds = professionalPortfolioServiceId
    ? [professionalPortfolioServiceId]
    : []

  const professionalPortfolioStartDate = professionalPortfolioPeriodFrom
    ? appointmentRangeBoundary(
        professionalPortfolioPeriodFrom,
        establishment.timezone,
      )
    : undefined
  const professionalPortfolioEndDate = professionalPortfolioPeriodTo
    ? appointmentRangeBoundary(
        professionalPortfolioPeriodTo,
        establishment.timezone,
        true,
      )
    : undefined

  const professionalPortfolioListFilters: ProfessionalPortfolioListFilters = {
    serviceId: professionalPortfolioServiceId,
    startDate: professionalPortfolioStartDate,
    endDate: professionalPortfolioEndDate,
  }

  const hasProfessionalPortfolioPeriod =
    Boolean(professionalPortfolioPeriodFrom) ||
    Boolean(professionalPortfolioPeriodTo)
  const activeProfessionalPortfolioListFiltersCount =
    Number(Boolean(professionalPortfolioServiceId)) +
    Number(hasProfessionalPortfolioPeriod)

  const selectProfessionalPortfolioService = (selectedValues: string[]) => {
    void setProfessionalPortfolioFiltersSearch({
      service_id: selectedValues[0] ?? null,
      page: null,
    })
  }

  const clearProfessionalPortfolioListFilters = () => {
    void setProfessionalPortfolioFiltersSearch({
      service_id: null,
      from: null,
      to: null,
      page: null,
    })
  }

  return {
    professionalPortfolioPeriodFrom,
    professionalPortfolioPeriodTo,
    professionalPortfolioServicesCollection,
    professionalPortfolioServicePlaceholder,
    selectedProfessionalPortfolioServiceIds,
    professionalPortfolioListFilters,
    activeProfessionalPortfolioListFiltersCount,
    selectProfessionalPortfolioService,
    clearProfessionalPortfolioListFilters,
  }
}
