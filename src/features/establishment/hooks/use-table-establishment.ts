import type { PaginationPageChangeDetails } from '@chakra-ui/react'
import { parseAsInteger, useQueryStates } from 'nuqs'
import { useMemo, useTransition } from 'react'

import type { FilterSearchEstablishmentType } from '../types/filter-search-establishment.type'
import type { EstablishmentOrganizationProfileApiResponse } from '../types/get-establishment-api.response.type'

export function useTableEstablishment(
  establishments: EstablishmentOrganizationProfileApiResponse[],
  search: Pick<FilterSearchEstablishmentType, 'page' | 'page_size'>,
) {
  const [isEstablishmentPaginationPending, startEstablishmentTableTransition] =
    useTransition()
  const [establishmentPagination, setEstablishmentPagination] = useQueryStates(
    {
      page: parseAsInteger.withDefault(search.page || 1),
      page_size: parseAsInteger.withDefault(search.page_size || 4).withOptions({
        clearOnDefault: false,
      }),
    },
    {
      shallow: false,
    },
  )

  const visibleEstablishments = useMemo<
    EstablishmentOrganizationProfileApiResponse[]
  >(() => {
    const firstVisibleEstablishmentIndex =
      (establishmentPagination.page - 1) * establishmentPagination.page_size
    const endVisibleEstablishmentIndex =
      firstVisibleEstablishmentIndex + establishmentPagination.page_size
    return establishments.slice(
      firstVisibleEstablishmentIndex,
      endVisibleEstablishmentIndex,
    )
  }, [
    establishments,
    establishmentPagination.page,
    establishmentPagination.page_size,
  ])

  const hasNoMatchingEstablishments = establishments.length === 0
  const establishmentPaginationSummary = `Exibindo ${visibleEstablishments.length} de ${establishments.length} estabelecimentos`

  const changeEstablishmentPage = (pageChange: PaginationPageChangeDetails) => {
    startEstablishmentTableTransition(() => {
      setEstablishmentPagination({
        page: pageChange.page,
        page_size: pageChange.pageSize,
      })
    })
  }

  return {
    establishmentPagination,
    visibleEstablishments,
    isEstablishmentPaginationPending,
    hasNoMatchingEstablishments,
    establishmentPaginationSummary,
    changeEstablishmentPage,
    startEstablishmentTableTransition,
  }
}
