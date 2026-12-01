import type { Dayjs } from 'dayjs'

import { buildAppointmentNotificationMenuDescription } from '../helpers/build-appointment-notification-descriptions'
import type { AppointmentNotificationApiResponse } from '../types/appointment-notification.api.type'
import {
  appointmentNotificationTypeColorPalette,
  appointmentNotificationTypeIcon,
  appointmentNotificationTypeSummaryAction,
} from '../types/appointment-notification-type.type'

export function useMenuAppointmentNotificationItem(
  appointmentNotification: AppointmentNotificationApiResponse,
  menuNotificationsCurrentTime: Dayjs,
) {
  const isUnreadAppointmentNotification =
    appointmentNotification.readAt === null
  const appointmentNotificationIcon =
    appointmentNotificationTypeIcon[appointmentNotification.type]
  const appointmentNotificationColorPalette =
    appointmentNotificationTypeColorPalette[appointmentNotification.type]
  const appointmentNotificationAction = `${appointmentNotificationTypeSummaryAction[appointmentNotification.type]} ${appointmentNotification.serviceName}`
  const appointmentNotificationDescription =
    buildAppointmentNotificationMenuDescription(
      appointmentNotification,
      menuNotificationsCurrentTime,
    )

  return {
    isUnreadAppointmentNotification,
    appointmentNotificationIcon,
    appointmentNotificationColorPalette,
    appointmentNotificationAction,
    appointmentNotificationDescription,
  }
}
