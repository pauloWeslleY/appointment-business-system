import z from 'zod'

import {
  AppointmentNotificationType,
  appointmentNotificationTypeColorPalette,
  type AppointmentNotificationTypeValue,
} from './appointment-notification-type.type'

export const AppointmentNotificationFilter = {
  ALL: 'all',
  SCHEDULED: AppointmentNotificationType.SCHEDULED,
  CANCELLED: AppointmentNotificationType.CANCELLED,
  RESCHEDULED: AppointmentNotificationType.RESCHEDULED,
} as const

export const APPOINTMENT_NOTIFICATION_FILTERS = Object.values(
  AppointmentNotificationFilter,
)

export const AppointmentNotificationFilterSchema = z.enum(
  AppointmentNotificationFilter,
)

export type AppointmentNotificationFilterValue = z.infer<
  typeof AppointmentNotificationFilterSchema
>

export const appointmentNotificationFilterLabel: Record<
  AppointmentNotificationFilterValue,
  string
> = {
  [AppointmentNotificationFilter.ALL]: 'Todas',
  [AppointmentNotificationFilter.SCHEDULED]: 'Novos',
  [AppointmentNotificationFilter.CANCELLED]: 'Cancelados',
  [AppointmentNotificationFilter.RESCHEDULED]: 'Reagendados',
}

export const appointmentNotificationFilterShortLabel: Record<
  AppointmentNotificationFilterValue,
  string
> = {
  [AppointmentNotificationFilter.ALL]: 'Todas',
  [AppointmentNotificationFilter.SCHEDULED]: 'Novos',
  [AppointmentNotificationFilter.CANCELLED]: 'Cancel.',
  [AppointmentNotificationFilter.RESCHEDULED]: 'Reag.',
}

export function resolveAppointmentNotificationFilterType(
  appointmentNotificationFilter: AppointmentNotificationFilterValue,
): AppointmentNotificationTypeValue | null {
  if (appointmentNotificationFilter === AppointmentNotificationFilter.ALL) {
    return null
  }

  return appointmentNotificationFilter
}

export const appointmentNotificationFilterColorPalette: Record<
  AppointmentNotificationFilterValue,
  string
> = {
  [AppointmentNotificationFilter.ALL]: 'secondary',
  [AppointmentNotificationFilter.SCHEDULED]:
    appointmentNotificationTypeColorPalette[
      AppointmentNotificationFilter.SCHEDULED
    ],
  [AppointmentNotificationFilter.CANCELLED]:
    appointmentNotificationTypeColorPalette[
      AppointmentNotificationFilter.CANCELLED
    ],
  [AppointmentNotificationFilter.RESCHEDULED]:
    appointmentNotificationTypeColorPalette[
      AppointmentNotificationFilter.RESCHEDULED
    ],
}
