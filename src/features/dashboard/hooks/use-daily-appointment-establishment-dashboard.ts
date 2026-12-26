import { useMatch } from '@tanstack/react-router'
import { useMemo, useTransition } from 'react'

import { useDashboardOverview } from './use-dashboard-overview'

export function useDailyAppointmentEstablishmentDashboard(searchParams: {
  establishmentId: string
  from: string
  to: string
}) {
  const [isLoadingTableDailyAppointment, startTransition] = useTransition()
  const { search } = useMatch({
    from: '/_app/_authenticated/dashboard/$slug/overview/',
  })
  const {
    data: dailyAppointmentsEstablishmentDashboard = [],
    error: errorDailyAppointmentsEstablishmentDashboard,
    isLoading: isLoadingDailyAppointmentsEstablishmentDashboard,
  } = useDashboardOverview(
    {
      establishmentId: searchParams.establishmentId,
      from: searchParams.from,
      to: searchParams.to,
    },
    (overview) => overview.dailyAppointments,
  )

  const filteredDailyAppointmentsEstablishmentDashboard = useMemo(() => {
    const statusesSelected = search.status_table
      ? search.status_table.split(',')
      : []

    return dailyAppointmentsEstablishmentDashboard.filter(
      (appointment) =>
        statusesSelected.length === 0 ||
        statusesSelected.includes(appointment.status),
    )
  }, [dailyAppointmentsEstablishmentDashboard, search.status_table])

  return {
    filteredDailyAppointmentsEstablishmentDashboard,
    errorDailyAppointmentsEstablishmentDashboard,
    isLoadingDailyAppointmentsEstablishmentDashboard,
    isLoadingTableDailyAppointment,
    startTransition,
  }
}
