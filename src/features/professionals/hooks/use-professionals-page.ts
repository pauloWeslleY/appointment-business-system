import { useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import { parseAsInteger, useQueryStates } from 'nuqs'
import { useState } from 'react'

import { useAppSession } from '@/features/authentication/hooks/use-app-session'
import { useEstablishmentStaffingMode } from '@/features/establishment/hooks/use-establishment-staffing-mode'
import { usePagination } from '@/shared/hooks/use-pagination'

import { professionalPageQueryOptions } from '../queries/professional-page.query-options'

const establishmentDashboardRoute = getRouteApi(
  '/_app/_authenticated/dashboard/$slug',
)
const professionalsRoute = getRouteApi(
  '/_app/_authenticated/dashboard/$slug/professionals/',
)

export function useProfessionalsPage() {
  const [professionalEditorState, setProfessionalEditorState] = useState<{
    professionalId: string
    professionalsScopeKey: string
  } | null>(null)

  const [{ page: currentPage, page_size: pageSize }] = useQueryStates({
    page: parseAsInteger.withDefault(1),
    page_size: parseAsInteger.withDefault(10),
  })
  const { q: professionalsSearchTerm = '' } = professionalsRoute.useSearch()
  const { establishment } = establishmentDashboardRoute.useLoaderData()
  const { data: session } = useAppSession()
  const professionalsScopeKey = `${session?.user.id ?? ''}:${session?.session.activeOrganizationId ?? ''}:${establishment.id}`
  const {
    data: professionalsPageData,
    isPending: isLoadingProfessionals,
    error: professionalsError,
    refetch: refetchProfessionals,
  } = useQuery({
    ...professionalPageQueryOptions(
      {
        establishmentId: establishment.id,
        page: currentPage,
        pageSize,
        q: professionalsSearchTerm,
      },
      session?.user.id,
      session?.session.activeOrganizationId,
    ),
  })
  const professionals = professionalsPageData?.professionals ?? []
  const filteredProfessionalsCount = professionalsPageData?.total ?? 0
  const professionalsSummary = professionalsPageData?.summary
  const professionalEditor =
    professionalEditorState?.professionalsScopeKey === professionalsScopeKey
      ? professionalEditorState
      : null

  const {
    pagination: professionalsPagination,
    loadTablePagination: visibleProfessionals,
    handlePaginationChange: handleProfessionalsPageChange,
  } = usePagination(professionals, filteredProfessionalsCount)

  const { isSoloEstablishment } = useEstablishmentStaffingMode()

  const openProfessionalEditor = (professionalId: string) =>
    setProfessionalEditorState({ professionalId, professionalsScopeKey })

  const closeProfessionalEditor = () => setProfessionalEditorState(null)
  const retryProfessionals = () => refetchProfessionals()

  const hasNoVisibleProfessionals = visibleProfessionals.length === 0
  const hasNoRegisteredProfessionals = (professionalsSummary?.total ?? 0) === 0
  const hasProfessionalsPagination =
    filteredProfessionalsCount > professionalsPagination.page_size

  return {
    hasNoVisibleProfessionals,
    hasProfessionalsPagination,
    hasNoRegisteredProfessionals,
    professionals,
    visibleProfessionals,
    filteredProfessionalsCount,
    professionalsSummary,
    professionalsPagination,
    handleProfessionalsPageChange,
    isLoadingProfessionals,
    professionalsError,
    retryProfessionals,
    professionalEditor,
    openProfessionalEditor,
    closeProfessionalEditor,
    professionalsScopeKey,
    isSoloEstablishment,
  }
}
