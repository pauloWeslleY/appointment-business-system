import type { AppointmentNotificationsQueryScope } from '../types/appointment-notification.api.type'
import type { AppointmentNotificationFilterValue } from '../types/appointment-notification-filter.type'

export const appointmentNotificationQueryKeys = {
  all: ['appointment-notifications'] as const,

  scope: (appointmentNotificationsScope: AppointmentNotificationsQueryScope) =>
    [
      ...appointmentNotificationQueryKeys.all,
      {
        userId: appointmentNotificationsScope.userId ?? null,
        organizationId: appointmentNotificationsScope.organizationId ?? null,
        establishmentId: appointmentNotificationsScope.establishmentId ?? null,
      },
    ] as const,

  list: (
    appointmentNotificationsScope: AppointmentNotificationsQueryScope,
    appointmentNotificationFilter: AppointmentNotificationFilterValue,
  ) =>
    [
      ...appointmentNotificationQueryKeys.scope(appointmentNotificationsScope),
      'list',
      appointmentNotificationFilter,
    ] as const,

  latest: (appointmentNotificationsScope: AppointmentNotificationsQueryScope) =>
    [
      ...appointmentNotificationQueryKeys.scope(appointmentNotificationsScope),
      'latest',
    ] as const,

  unreadCount: (
    appointmentNotificationsScope: AppointmentNotificationsQueryScope,
  ) =>
    [
      ...appointmentNotificationQueryKeys.scope(appointmentNotificationsScope),
      'unread-count',
    ] as const,

  details: (
    appointmentNotificationsScope: AppointmentNotificationsQueryScope,
    notificationId?: string | null,
  ) =>
    [
      ...appointmentNotificationQueryKeys.scope(appointmentNotificationsScope),
      'details',
      notificationId ?? null,
    ] as const,
} as const
