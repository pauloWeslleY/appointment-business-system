import type { ColorPalette } from '@chakra-ui/react'

import {
  AppointmentStatus,
  appointmentStatusLabel,
} from '@/features/appointment/types/appointment-status.type'

import type { DashboardAppointmentStatus } from './dashboard-query.api.type'

interface DashboardAppointmentStatusLabel {
  label: string
  color: ColorPalette
}

export const dashboardAppointmentStatusLabels: Record<
  DashboardAppointmentStatus,
  DashboardAppointmentStatusLabel
> = {
  [AppointmentStatus.PENDING]: {
    label: appointmentStatusLabel[AppointmentStatus.PENDING],
    color: 'yellow',
  },
  [AppointmentStatus.CONFIRMED]: {
    label: appointmentStatusLabel[AppointmentStatus.CONFIRMED],
    color: 'blue',
  },
  [AppointmentStatus.CONCLUDED]: {
    label: appointmentStatusLabel[AppointmentStatus.CONCLUDED],
    color: 'green',
  },
  [AppointmentStatus.CANCELLED]: {
    label: appointmentStatusLabel[AppointmentStatus.CANCELLED],
    color: 'red',
  },
}
