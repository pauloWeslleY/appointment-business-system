import { useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'

import { useAppSession } from '@/features/authentication/hooks/use-app-session'

import { appointmentRangeBoundary } from '../helpers/appointment-date'
import { appointmentPageQueryOptions } from '../queries/appointment-page.query-options'
import { AppointmentStatus } from '../types/appointment-status.type'

const pageRoute = getRouteApi(
  '/_app/_authenticated/dashboard/$slug/appointment/',
)
const dashboardRoute = getRouteApi('/_app/_authenticated/dashboard/$slug')

export function useAppointmentPage() {
  const initialSearch = pageRoute.useSearch()
  const { establishment } = dashboardRoute.useLoaderData()
  const { data: session } = useAppSession()

  const {
    data: appointmentsPageData,
    error: appointmentsError,
    isLoading: isLoadingAppointments,
    refetch: refetchAppointments,
  } = useQuery(
    appointmentPageQueryOptions(
      {
        establishmentId: establishment.id,
        organizationId: session?.session.activeOrganizationId ?? '',
        from: appointmentRangeBoundary(
          initialSearch.from ?? '',
          establishment.timezone,
        ),
        to: appointmentRangeBoundary(
          initialSearch.to ?? '',
          establishment.timezone,
          true,
        ),
        page: initialSearch.page,
        pageSize: initialSearch.page_size,
        q: initialSearch.q,
        status: initialSearch.status ?? undefined,
        serviceId: initialSearch.service_id ?? undefined,
      },
      session?.user.id,
    ),
  )

  const appointments = appointmentsPageData?.appointments ?? []
  const totalAppointments = appointmentsPageData?.total ?? 0
  const appointmentsSummaryStatus = appointmentsPageData?.summary
  const appointmentsScopeKey = `${session?.user.id ?? ''}:${session?.session.activeOrganizationId ?? ''}:${establishment.id}`
  const pendingAppointmentsCount =
    appointmentsSummaryStatus?.byStatus[AppointmentStatus.PENDING] ?? 0
  const hasPendingAppointments = pendingAppointmentsCount > 0

  const retryAppointments = () => refetchAppointments()

  return {
    appointments,
    totalAppointments,
    appointmentsSummaryStatus,
    appointmentsError,
    isLoadingAppointments,
    retryAppointments,
    appointmentsScopeKey,
    pendingAppointmentsCount,
    hasPendingAppointments,
  }
}
