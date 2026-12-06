import { useInfiniteQuery } from '@tanstack/react-query'
import { useSearch } from '@tanstack/react-router'
import { parseAsBoolean, parseAsString, useQueryStates } from 'nuqs'
import { useMemo, useState, useTransition } from 'react'

import { useAppSession } from '@/features/authentication/hooks/use-app-session'

import {
  DIALOG_TABLE_TAX_INFORMATION,
  type DialogTableTaxInformationType,
} from '../constants/dialog-table-tax-information.constants'
import { sessionStorageSelectedLegalEntity } from '../helpers/tax-information-session-storage'
import { taxInformationListQueryOptions } from '../queries/tax-information.query-options'
import { useFilterTableTaxInformation } from './use-filter-table-tax-information'

export function useTableLegalEntities() {
  const [isPendingTableLegalEntities, startTransition] = useTransition()
  const [
    menuOpenTableActionsLegalEntities,
    setMenuOpenTableActionsLegalEntities,
  ] = useState(false)
  const [anchorElement, setAnchorElement] = useState<HTMLElement | null>(null)
  const [searchParamsTaxInformation, setSearchParamsTaxInformation] =
    useQueryStates(
      {
        openDialogUpdate: parseAsBoolean.withDefault(false),
        openDialogSummary: parseAsBoolean.withDefault(false),
        nextCursor: parseAsString,
      },
      {
        shallow: true,
        urlKeys: {
          openDialogUpdate: DIALOG_TABLE_TAX_INFORMATION.UPDATE,
          openDialogSummary: DIALOG_TABLE_TAX_INFORMATION.SUMMARY,
          nextCursor: 'next_cursor',
        },
      },
    )
  const { q } = useSearch({ from: '/_app/_authenticated/_admin/settings/' })
  const { data: session } = useAppSession()
  const { filterTaxInformation } = useFilterTableTaxInformation(startTransition)
  const {
    data: legalEntityPages,
    error: errorLegalEntities,
    isError: isErrorListLegalEntities,
    isLoading: isLoadingListLegalEntities,
    isFetching: isFetchingLegalEntities,
    isFetchingNextPage: isFetchingNextLegalEntitiesPage,
    isFetchNextPageError: hasNextLegalEntitiesPageError,
    hasNextPage: hasMoreLegalEntities,
    fetchNextPage: fetchNextLegalEntitiesPage,
  } = useInfiniteQuery(
    taxInformationListQueryOptions(
      session?.session?.activeOrganizationId ?? null,
      session?.user.id,
      filterTaxInformation.limit,
    ),
  )

  const legalEntitiesTable = useMemo(() => {
    const searchTerm = q?.trim().toLowerCase() ?? ''
    const legalEntities = legalEntityPages?.pages.flatMap(
      (page) => page.legalEntities,
    )

    return (legalEntities ?? []).filter((legalEntity) => {
      const matchesName =
        !searchTerm ||
        legalEntity.legalName.toLowerCase().includes(searchTerm) ||
        legalEntity.tradeName.toLowerCase().includes(searchTerm)

      const matchesStatuses =
        filterTaxInformation.status.length === 0 ||
        filterTaxInformation.status.includes(legalEntity.status)

      return matchesName && matchesStatuses
    })
  }, [legalEntityPages, q, filterTaxInformation.status])

  const messageErrorLegalEntities = useMemo(() => {
    if (!legalEntityPages && errorLegalEntities) {
      return (
        errorLegalEntities.message ||
        'Ops, não foi possível carregar as entidades legais'
      )
    }

    return 'Não foi possível carregar as entidades legais'
  }, [legalEntityPages, errorLegalEntities])

  const disabledNextCursor = !hasMoreLegalEntities || isFetchingLegalEntities

  function handleOpenDialogTaxInformation(
    open: boolean,
    dialog: DialogTableTaxInformationType,
  ) {
    const dialogKey: Record<DialogTableTaxInformationType, string> = {
      [DIALOG_TABLE_TAX_INFORMATION.UPDATE]: 'openDialogUpdate',
      [DIALOG_TABLE_TAX_INFORMATION.SUMMARY]: 'openDialogSummary',
    }
    const dialogSelected = dialogKey[dialog]
    setSearchParamsTaxInformation((prev) => ({
      ...prev,
      [dialogSelected]: open,
    }))
  }

  function handleNextCursorTaxInformation() {
    if (disabledNextCursor) {
      return
    }
    void fetchNextLegalEntitiesPage({ cancelRefetch: false })
  }

  function handleMenuOpenTableActionsLegalEntities(
    event: React.MouseEvent<HTMLButtonElement>,
    id: string,
  ) {
    setAnchorElement(event.currentTarget)
    setMenuOpenTableActionsLegalEntities(true)
    sessionStorageSelectedLegalEntity.set(id)
  }

  function handleMenuTableActionsLegalEntities(open: boolean) {
    setMenuOpenTableActionsLegalEntities(open)

    if (
      !open &&
      !searchParamsTaxInformation.openDialogSummary &&
      !searchParamsTaxInformation.openDialogUpdate
    ) {
      sessionStorageSelectedLegalEntity.remove()
      return
    }
  }

  return {
    anchorElement,
    disabledNextCursor,
    legalEntitiesTable,
    isErrorListLegalEntities,
    isLoadingListLegalEntities,
    isPendingTableLegalEntities,
    isFetchingNextLegalEntitiesPage,
    hasNextLegalEntitiesPageError,
    hasMoreLegalEntities,
    searchParamsTaxInformation,
    messageErrorLegalEntities,
    menuOpenTableActionsLegalEntities,
    startTransition,
    handleNextCursorTaxInformation,
    handleOpenDialogTaxInformation,
    handleMenuTableActionsLegalEntities,
    handleMenuOpenTableActionsLegalEntities,
  }
}
