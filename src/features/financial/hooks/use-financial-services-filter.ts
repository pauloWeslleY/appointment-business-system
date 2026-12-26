import { createListCollection } from '@chakra-ui/react'
import { useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import { useMemo } from 'react'

import { useAppSession } from '@/features/authentication/hooks/use-app-session'
import { serviceEstablishmentListQueryOptions } from '@/features/service-establishment/queries/service-establishment.query-options'

import { useFinancialSearch } from './use-financial-search'

const dashboardSlugRoute = getRouteApi('/_app/_authenticated/dashboard/$slug')

export function useFinancialServicesFilter() {
  const { establishment } = dashboardSlugRoute.useLoaderData()
  const { data: session } = useAppSession()
  const [{ services: selectedServiceIds }, setFinancialSearch] =
    useFinancialSearch()
  const {
    data: establishmentServices,
    error: financialServiceOptionsError,
    isPending: isLoadingFinancialServiceOptions,
  } = useQuery(
    serviceEstablishmentListQueryOptions(
      establishment.id,
      session?.session.activeOrganizationId ?? undefined,
      session?.user.id,
    ),
  )

  const financialServiceOptions = useMemo(
    () =>
      createListCollection({
        items: (establishmentServices ?? []).map((establishmentService) => ({
          label: establishmentService.name,
          value: establishmentService.id,
        })),
      }),
    [establishmentServices],
  )

  const isFinancialServicesFilterDisabled =
    isLoadingFinancialServiceOptions || Boolean(financialServiceOptionsError)

  const changeSelectedFinancialServices = (serviceIds: string[]) => {
    void setFinancialSearch({ services: serviceIds })
  }

  const clearSelectedFinancialServices = () => {
    void setFinancialSearch({ services: null })
  }

  return {
    selectedServiceIds,
    financialServiceOptions,
    isLoadingFinancialServiceOptions,
    isFinancialServicesFilterDisabled,
    changeSelectedFinancialServices,
    clearSelectedFinancialServices,
  }
}
