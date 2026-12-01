import { createListCollection } from '@chakra-ui/react'
import { useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import { useMemo } from 'react'

import { useAppSession } from '@/features/authentication/hooks/use-app-session'
import { professionalsListQueryOptions } from '@/features/professionals/queries/professionals.query-options'

import { useFinancialOverview } from './use-financial-overview'
import { useFinancialSearch } from './use-financial-search'

const dashboardSlugRoute = getRouteApi('/_app/_authenticated/dashboard/$slug')

export function useFinancialProfessionalsFilter() {
  const { establishment } = dashboardSlugRoute.useLoaderData()
  const { data: session } = useAppSession()
  const { isProfessionalRankingAvailable } = useFinancialOverview()
  const [{ professionals: selectedProfessionalIds }, setFinancialSearch] =
    useFinancialSearch()
  const {
    data: establishmentProfessionals,
    error: financialProfessionalOptionsError,
    isPending: isLoadingFinancialProfessionalOptions,
  } = useQuery(
    professionalsListQueryOptions(
      isProfessionalRankingAvailable ? establishment.id : undefined,
      session?.user.id,
      session?.session.activeOrganizationId ?? undefined,
    ),
  )

  const financialProfessionalOptions = useMemo(
    () =>
      createListCollection({
        items: (establishmentProfessionals?.professionals ?? []).map(
          (establishmentProfessional) => ({
            label: establishmentProfessional.displayName,
            value: establishmentProfessional.id,
          }),
        ),
      }),
    [establishmentProfessionals],
  )

  const isFinancialProfessionalsFilterDisabled =
    isLoadingFinancialProfessionalOptions ||
    Boolean(financialProfessionalOptionsError)

  const changeSelectedFinancialProfessionals = (professionalIds: string[]) => {
    void setFinancialSearch({ professionals: professionalIds })
  }

  const clearSelectedFinancialProfessionals = () => {
    void setFinancialSearch({ professionals: null })
  }

  return {
    selectedProfessionalIds,
    financialProfessionalOptions,
    isProfessionalRankingAvailable,
    isLoadingFinancialProfessionalOptions,
    isFinancialProfessionalsFilterDisabled,
    changeSelectedFinancialProfessionals,
    clearSelectedFinancialProfessionals,
  }
}
