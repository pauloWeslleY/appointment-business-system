import { useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import { parseAsInteger, parseAsString, useQueryStates } from 'nuqs'

import { useAppSession } from '@/features/authentication/hooks/use-app-session'

import { customerPageQueryOptions } from '../queries/customer-page.query-options'

const dashboardRoute = getRouteApi('/_app/_authenticated/dashboard/$slug')
const customersRoute = getRouteApi(
  '/_app/_authenticated/dashboard/$slug/customers/',
)

export function useCustomersPage() {
  const { establishment } = dashboardRoute.useLoaderData()
  const { q: customersSearchTerm = '' } = customersRoute.useSearch()
  const { data: session } = useAppSession()
  const [search] = useQueryStates({
    page: parseAsInteger.withDefault(1),
    page_size: parseAsInteger.withDefault(10),
    status: parseAsString.withDefault(''),
    sex: parseAsString,
  })
  const active =
    search.status === 'active'
      ? true
      : search.status === 'inactive'
        ? false
        : undefined

  const { data, error, isLoading, refetch } = useQuery({
    ...customerPageQueryOptions(
      {
        establishmentId: establishment.id,
        page: search.page,
        pageSize: search.page_size,
        q: customersSearchTerm,
        gender: search.sex ?? undefined,
        active,
      },
      session?.user.id,
      session?.session.activeOrganizationId,
    ),
  })

  const retryCustomers = () => refetch()

  return {
    customers: data?.customers ?? [],
    total: data?.total ?? 0,
    summary: data?.summary,
    customersError: error,
    isLoadingCustomers: isLoading,
    retryCustomers,
    scopeKey: `${session?.user.id ?? ''}:${session?.session.activeOrganizationId ?? ''}:${establishment.id}`,
  }
}
