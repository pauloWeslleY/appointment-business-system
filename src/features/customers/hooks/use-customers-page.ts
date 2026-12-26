import { useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import { parseAsInteger, parseAsString, useQueryStates } from 'nuqs'

import { useAppSession } from '@/features/authentication/hooks/use-app-session'

import { customerPageQueryOptions } from '../queries/customers.query-options'
import { CustomerStatusFilter } from '../types/customer-status-filter.type'

const dashboardRoute = getRouteApi('/_app/_authenticated/dashboard/$slug')
const customersRoute = getRouteApi(
  '/_app/_authenticated/dashboard/$slug/customers/',
)

const resolveActiveCustomersFilter = (customerStatusFilter: string) => {
  if (customerStatusFilter === CustomerStatusFilter.ACTIVE) {
    return true
  }

  if (customerStatusFilter === CustomerStatusFilter.INACTIVE) {
    return false
  }

  return undefined
}

export function useCustomersPage() {
  const { establishment } = dashboardRoute.useLoaderData()
  const { q: customersSearchTerm = '' } = customersRoute.useSearch()
  const { data: session } = useAppSession()
  const [customersSearch] = useQueryStates({
    page: parseAsInteger.withDefault(1),
    page_size: parseAsInteger.withDefault(10),
    status: parseAsString.withDefault(''),
    sex: parseAsString,
  })
  const activeCustomersFilter = resolveActiveCustomersFilter(
    customersSearch.status,
  )

  const {
    data: customerPage,
    error: customersError,
    isLoading: isLoadingCustomers,
    refetch: refetchCustomers,
  } = useQuery(
    customerPageQueryOptions(
      {
        establishmentId: establishment.id,
        page: customersSearch.page,
        pageSize: customersSearch.page_size,
        q: customersSearchTerm,
        gender: customersSearch.sex ?? undefined,
        active: activeCustomersFilter,
      },
      session?.user.id,
      session?.session.activeOrganizationId ?? undefined,
    ),
  )

  const scopeKey = `${session?.user.id ?? ''}:${session?.session.activeOrganizationId ?? ''}:${establishment.id}`

  const customers = customerPage?.customers ?? []
  const totalCustomers = customerPage?.total ?? 0
  const customersSummary = customerPage?.summary

  const retryCustomers = () => refetchCustomers()

  return {
    customers,
    totalCustomers,
    customersSummary,
    customersError,
    isLoadingCustomers,
    retryCustomers,
    scopeKey,
  }
}
