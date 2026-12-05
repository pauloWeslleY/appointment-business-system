import { useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import { parseAsInteger, parseAsString, useQueryStates } from 'nuqs'

import { useAppSession } from '@/features/authentication/hooks/use-app-session'

import { toActiveServiceEstablishmentFilter } from '../helpers/status-service-establishement'
import { servicePageQueryOptions } from '../queries/service-establishment.query-options'
import { ServiceEstablishmentViewMode } from '../types/service-establishment-view-mode.type'
import { useServiceEstablishmentViewMode } from './use-service-establishment-view-mode'

const servicesRoute = getRouteApi(
  '/_app/_authenticated/dashboard/$slug/services/',
)

export function useServicePage(establishmentId: string) {
  const { q: servicesSearchTerm = '' } = servicesRoute.useSearch()
  const [search] = useQueryStates({
    page: parseAsInteger.withDefault(1),
    page_size: parseAsInteger.withDefault(12),
    status: parseAsString.withDefault(''),
    category: parseAsString,
  })
  const { data: session } = useAppSession()
  const isActiveServicesFilter = toActiveServiceEstablishmentFilter(
    search.status,
  )

  const {
    data: servicesPageData,
    error: servicesError,
    isLoading: isLoadingServices,
    refetch: refetchServices,
  } = useQuery({
    ...servicePageQueryOptions(
      {
        establishmentId,
        page: search.page,
        pageSize: search.page_size,
        q: servicesSearchTerm,
        active: isActiveServicesFilter,
        categoryId: search.category ?? undefined,
      },
      session?.user.id,
      session?.session.activeOrganizationId,
    ),
  })

  const services = servicesPageData?.services ?? []
  const totalServices = servicesPageData?.total ?? 0
  const servicesSummary = servicesPageData?.summary
  const servicesScopeKey = `${session?.user.id ?? ''}:${session?.session.activeOrganizationId ?? ''}:${establishmentId}`

  const { serviceEstablishmentViewMode, changeServiceEstablishmentViewMode } =
    useServiceEstablishmentViewMode()
  const isServicesTableViewMode =
    serviceEstablishmentViewMode === ServiceEstablishmentViewMode.TABLE

  const retryServices = () => refetchServices()

  return {
    serviceEstablishmentViewMode,
    isServicesTableViewMode,
    changeServiceEstablishmentViewMode,
    services,
    totalServices,
    servicesSummary,
    servicesError,
    isLoadingServices,
    retryServices,
    servicesScopeKey,
  }
}
