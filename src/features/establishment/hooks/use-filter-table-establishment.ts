import {
  parseAsArrayOf,
  parseAsString,
  parseAsStringLiteral,
  useQueryStates,
} from 'nuqs'

import {
  ALL_ESTABLISHMENT_OPENING_FILTER,
  isEstablishmentOpeningFilter,
  mapColorEstablishmentOpeningFilter,
} from '../types/establishment-opening-filter.type'
import {
  type EstablishmentStatusType,
  STATUSES_ESTABLISHMENT,
} from '../types/establishment-status.type'

export function useFilterTableEstablishment(
  startEstablishmentTableTransition: React.TransitionStartFunction,
) {
  const [establishmentTableFilters, setFilterSearchParamsTableEstablishment] =
    useQueryStates(
      {
        opening: parseAsString.withDefault(ALL_ESTABLISHMENT_OPENING_FILTER),
        status: parseAsArrayOf(
          parseAsStringLiteral(STATUSES_ESTABLISHMENT),
        ).withDefault([]),
      },
      {
        shallow: false,
      },
    )

  const selectedOpeningEstablishment = establishmentTableFilters.opening

  const establishmentOpeningFilterColor = isEstablishmentOpeningFilter(
    selectedOpeningEstablishment,
  )
    ? mapColorEstablishmentOpeningFilter[selectedOpeningEstablishment]
    : undefined

  const changeEstablishmentOpeningFilter = (openingFilter: string | null) => {
    startEstablishmentTableTransition(() => {
      void setFilterSearchParamsTableEstablishment({
        opening: openingFilter ?? ALL_ESTABLISHMENT_OPENING_FILTER,
      })
    })
  }

  const changeEstablishmentStatusFilter = (
    selectedStatuses: EstablishmentStatusType[],
  ) => {
    startEstablishmentTableTransition(() => {
      void setFilterSearchParamsTableEstablishment({ status: selectedStatuses })
    })
  }

  const clearEstablishmentStatusFilter = () => {
    startEstablishmentTableTransition(() => {
      void setFilterSearchParamsTableEstablishment({ status: null })
    })
  }

  return {
    establishmentOpeningFilterColor,
    establishmentTableFilters,
    changeEstablishmentStatusFilter,
    changeEstablishmentOpeningFilter,
    clearEstablishmentStatusFilter,
  }
}
