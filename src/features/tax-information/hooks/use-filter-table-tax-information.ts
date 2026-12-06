import { createListCollection } from '@chakra-ui/react'
import {
  parseAsArrayOf,
  parseAsInteger,
  parseAsStringLiteral,
  useQueryStates,
} from 'nuqs'

import {
  TAX_INFORMATION_STATUSES,
  type TaxInformationStatus,
} from '../types/tax-information-status.type'

export const collectionLimitTaxInformation = createListCollection({
  items: [5, 10, 50, 100].map((page) => ({
    value: page.toString(),
    label: page.toString(),
  })),
})

export function useFilterTableTaxInformation(
  startTransition: React.TransitionStartFunction,
) {
  const [
    { limit: limitTaxInformation, status: statusTaxInformation },
    setFilterTaxInformation,
  ] = useQueryStates(
    {
      limit: parseAsInteger.withDefault(5),
      status: parseAsArrayOf(
        parseAsStringLiteral(TAX_INFORMATION_STATUSES),
      ).withDefault([]),
    },
    {
      shallow: true,
      startTransition,
    },
  )

  const onChangeLimitTaxInformation = (limit: string[]) => {
    setFilterTaxInformation((prev) => ({
      ...prev,
      limit: Number(limit[0] ?? 5),
    }))
  }

  const onChangeStatusTaxInformation = (status: string[]) => {
    setFilterTaxInformation((prev) => ({
      ...prev,
      status: status as TaxInformationStatus,
    }))
  }

  const clearSelectTaxInformation = (value: 'limit' | 'status') => {
    const defaultValues = {
      limit: 5,
      status: [] as TaxInformationStatus,
    }

    setFilterTaxInformation((prev) => ({
      ...prev,
      [value]: defaultValues[value],
    }))
  }

  return {
    limitTaxInformation,
    statusTaxInformation,
    onChangeLimitTaxInformation,
    onChangeStatusTaxInformation,
    clearSelectTaxInformation,
  }
}
