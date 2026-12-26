import { createListCollection } from '@chakra-ui/react'
import { getRouteApi } from '@tanstack/react-router'
import { parseAsInteger, parseAsString, useQueryStates } from 'nuqs'
import { useMemo } from 'react'

import {
  ProfessionalCustomerRelationship,
  ProfessionalCustomerRelationshipSchema,
} from '../types/professional-customer-relationship.type'
import {
  ProfessionalCustomerSort,
  professionalCustomerSortOptions,
  ProfessionalCustomerSortSchema,
} from '../types/professional-customer-sort.type'

const professionalPortfolioRoute = getRouteApi(
  '/_app/_authenticated/dashboard/$slug/professionals/_pages/$professionalId/',
)

export function useProfessionalCustomersSearch() {
  const [, setProfessionalCustomersSearch] = useQueryStates(
    {
      relationship: parseAsString,
      sort_by: parseAsString,
      page: parseAsInteger,
    },
    { shallow: true },
  )
  const {
    q: professionalCustomersSearchTerm = '',
    relationship:
      professionalCustomerRelationship = ProfessionalCustomerRelationship.ALL,
    sort_by: professionalCustomerSort = ProfessionalCustomerSort.LAST_CONCLUDED,
  } = professionalPortfolioRoute.useSearch()

  const trimmedProfessionalCustomersSearchTerm =
    professionalCustomersSearchTerm.trim()
  const professionalCustomersSearch =
    trimmedProfessionalCustomersSearchTerm.length > 0
      ? trimmedProfessionalCustomersSearchTerm
      : undefined

  const professionalCustomerSortCollection = useMemo(
    () => createListCollection({ items: professionalCustomerSortOptions }),
    [],
  )
  const selectedProfessionalCustomerSorts = [professionalCustomerSort]

  const selectProfessionalCustomerRelationship = (selectedValue: string) => {
    const professionalCustomerRelationshipValidation =
      ProfessionalCustomerRelationshipSchema.safeParse(selectedValue)

    if (!professionalCustomerRelationshipValidation.success) {
      return
    }

    void setProfessionalCustomersSearch({
      relationship: professionalCustomerRelationshipValidation.data,
      page: null,
    })
  }

  const selectProfessionalCustomerSort = (selectedValues: string[]) => {
    const professionalCustomerSortValidation =
      ProfessionalCustomerSortSchema.safeParse(selectedValues[0])

    if (!professionalCustomerSortValidation.success) {
      return
    }

    void setProfessionalCustomersSearch({
      sort_by: professionalCustomerSortValidation.data,
      page: null,
    })
  }

  return {
    professionalCustomersSearch,
    professionalCustomerRelationship,
    professionalCustomerSort,
    professionalCustomerSortCollection,
    selectedProfessionalCustomerSorts,
    selectProfessionalCustomerRelationship,
    selectProfessionalCustomerSort,
  }
}
