import { useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import { useMemo } from 'react'

import { useAppSession } from '@/features/authentication/hooks/use-app-session'

import { toActiveServiceEstablishmentFilter } from '../helpers/status-service-establishement'
import { servicePageQueryOptions } from '../queries/service-establishment.query-options'
import { ServiceEstablishmentViewMode } from '../types/service-establishment-view-mode.type'
import { useServiceEstablishmentViewMode } from './use-service-establishment-view-mode'

const servicesRoute = getRouteApi(
  '/_app/_authenticated/dashboard/$slug/services/',
)

export function useServicePage(establishmentId: string) {
  const {
    q: servicesSearchTerm = '',
    page,
    page_size,
    status,
    category,
  } = servicesRoute.useSearch()
  const { data: session } = useAppSession()
  const { serviceEstablishmentViewMode, changeServiceEstablishmentViewMode } =
    useServiceEstablishmentViewMode()

  const {
    data: servicesPageData,
    error: servicesError,
    isLoading: isLoadingServices,
    refetch: refetchServices,
  } = useQuery({
    ...servicePageQueryOptions(
      {
        establishmentId,
        page,
        pageSize: page_size,
        q: servicesSearchTerm,
        active: toActiveServiceEstablishmentFilter(status),
        categoryId: category,
      },
      session?.user.id,
      session?.session.activeOrganizationId,
    ),
  })

  const { services, totalServices, servicesSummary } = useMemo(() => {
    const services = (servicesPageData?.services ?? []).toSorted((a, b) =>
      a.name.localeCompare(b.name, 'pt-BR', {
        sensitivity: 'base',
      }),
    )

    const totalServices = servicesPageData?.total ?? 0
    const servicesSummary = servicesPageData?.summary

    return {
      services,
      totalServices,
      servicesSummary,
    }
  }, [servicesPageData])

  const sessionUserId = session?.user.id ?? ''
  const sessionActiveOrganizationId =
    session?.session.activeOrganizationId ?? ''
  const servicesScopeKey = `${sessionUserId}:${sessionActiveOrganizationId}:${establishmentId}`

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
