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
  startTransition: React.TransitionStartFunction,
) {
  const [
    filterSearchParamsTableEstablishment,
    setFilterSearchParamsTableEstablishment,
  ] = useQueryStates(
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

  const selectedOpeningEstablishment =
    filterSearchParamsTableEstablishment.opening

  const colorOpeningEstablishment = isEstablishmentOpeningFilter(
    selectedOpeningEstablishment,
  )
    ? mapColorEstablishmentOpeningFilter[selectedOpeningEstablishment]
    : undefined

  const onChangeOpeningEstablishment = (opening: string | null) => {
    startTransition(() => {
      void setFilterSearchParamsTableEstablishment({
        opening: opening ?? ALL_ESTABLISHMENT_OPENING_FILTER,
      })
    })
  }

  const onChangeStatusEstablishment = (
    statusSelected: EstablishmentStatusType[],
  ) => {
    startTransition(() => {
      void setFilterSearchParamsTableEstablishment({ status: statusSelected })
    })
  }

  const clearStatusEstablishment = () => {
    startTransition(() => {
      void setFilterSearchParamsTableEstablishment({ status: null })
    })
  }

  return {
    colorOpeningEstablishment,
    filterSearchParamsTableEstablishment,
    onChangeStatusEstablishment,
    onChangeOpeningEstablishment,
    clearStatusEstablishment,
  }
}
