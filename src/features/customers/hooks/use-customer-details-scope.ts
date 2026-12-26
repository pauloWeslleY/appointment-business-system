import { getRouteApi } from '@tanstack/react-router'

import { useAppSession } from '@/features/authentication/hooks/use-app-session'

import type { CustomerDetailsQueryScope } from '../types/customer-appointment-history-api.type'

const establishmentDashboardRoute = getRouteApi(
  '/_app/_authenticated/dashboard/$slug',
)
const customerDetailsRoute = getRouteApi(
  '/_app/_authenticated/dashboard/$slug/customers/_pages/$customerId/',
)

export function useCustomerDetailsScope() {
  const { establishment } = establishmentDashboardRoute.useLoaderData()
  const customerId = customerDetailsRoute.useParams({
    select: (params) => params.customerId,
  })
  const { data: session } = useAppSession()

  const userId = session?.user.id
  const organizationId = session?.session.activeOrganizationId
  const establishmentId = establishment.id
  const establishmentTimezone = establishment.timezone
  const customerDetailsScope: CustomerDetailsQueryScope = {
    userId,
    organizationId,
    establishmentId,
    customerId,
  }
  const customerDetailsScopeKey = `${userId ?? ''}:${organizationId ?? ''}:${establishmentId}:${customerId}`

  return {
    customerDetailsScope,
    customerDetailsScopeKey,
    establishmentId,
    establishmentTimezone,
  }
}
