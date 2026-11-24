import { parseAsArrayOf, parseAsStringLiteral, useQueryState } from 'nuqs'

import {
  AppointmentStatus,
  appointmentStatusLabel,
  type AppointmentStatusType,
} from '@/features/appointment/types/appointment-status.type'

export function useFilterDailyAppointmentDashboard(
  startTransition: React.TransitionStartFunction,
) {
  const [statusTableDailyAppointment, setStatusTableDailyAppointment] =
    useQueryState(
      'status_table',
      parseAsArrayOf(parseAsStringLiteral(Object.values(AppointmentStatus)))
        .withDefault([])
        .withOptions({
          shallow: true,
        }),
    )

  const loadSelectFilterStatusTableDailyAppointment = Object.values(
    AppointmentStatus,
  ).map((status) => ({
    value: status,
    label: appointmentStatusLabel[status],
  }))

  const onChangeStatusTableDailyAppointment = (
    statusSelected: AppointmentStatusType,
  ) => {
    startTransition(() => {
      const newStatus = statusTableDailyAppointment.includes(statusSelected)
      const filteredStatus = statusTableDailyAppointment.filter(
        (status) => status !== statusSelected,
      )

      void setStatusTableDailyAppointment(
        newStatus
          ? filteredStatus
          : [...statusTableDailyAppointment, statusSelected],
      )
    })
  }

  const handleResetStatusTableDailyAppointment = () => {
    startTransition(() => {
      void setStatusTableDailyAppointment([])
    })
  }

  return {
    statusTableDailyAppointment,
    loadSelectFilterStatusTableDailyAppointment,
    onChangeStatusTableDailyAppointment,
    handleResetStatusTableDailyAppointment,
  }
}
