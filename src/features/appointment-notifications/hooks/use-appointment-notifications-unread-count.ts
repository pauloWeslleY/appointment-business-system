import { useQuery } from '@tanstack/react-query'

import { appointmentNotificationsUnreadCountQueryOptions } from '../queries/appointment-notification.query-options'
import { useAppointmentNotificationsScope } from './use-appointment-notifications-scope'

const NO_UNREAD_APPOINTMENT_NOTIFICATIONS = 0
const UNREAD_APPOINTMENT_NOTIFICATIONS_BADGE_LIMIT = 9

export function useAppointmentNotificationsUnreadCount(
  establishmentId: string,
) {
  const { appointmentNotificationsScope } =
    useAppointmentNotificationsScope(establishmentId)
  const { data: appointmentNotificationsUnreadCountResponse } = useQuery(
    appointmentNotificationsUnreadCountQueryOptions(
      appointmentNotificationsScope,
    ),
  )

  const appointmentNotificationsUnreadCount =
    appointmentNotificationsUnreadCountResponse?.unreadCount ??
    NO_UNREAD_APPOINTMENT_NOTIFICATIONS
  const hasUnreadAppointmentNotifications =
    appointmentNotificationsUnreadCount > NO_UNREAD_APPOINTMENT_NOTIFICATIONS
  const hasUnreadAppointmentNotificationsAboveBadgeLimit =
    appointmentNotificationsUnreadCount >
    UNREAD_APPOINTMENT_NOTIFICATIONS_BADGE_LIMIT
  const appointmentNotificationsUnreadBadge =
    hasUnreadAppointmentNotificationsAboveBadgeLimit
      ? `${UNREAD_APPOINTMENT_NOTIFICATIONS_BADGE_LIMIT}+`
      : String(appointmentNotificationsUnreadCount)

  return {
    appointmentNotificationsUnreadCount,
    appointmentNotificationsUnreadBadge,
    hasUnreadAppointmentNotifications,
  }
}
