import type { Dayjs } from 'dayjs'
import type { PanInfo } from 'motion/react'

import {
  formatAppointmentNotificationElapsedTime,
  formatAppointmentNotificationScheduleDay,
  formatAppointmentNotificationTime,
} from '../helpers/format-appointment-notification-dates'
import type { AppointmentNotificationApiResponse } from '../types/appointment-notification.api.type'
import {
  appointmentNotificationTypeActionLabel,
  appointmentNotificationTypeColorPalette,
} from '../types/appointment-notification-type.type'

const SWIPE_TO_READ_OFFSET = -80

export function useAppointmentNotificationListItem(
  appointmentNotification: AppointmentNotificationApiResponse,
  notificationsCurrentTime: Dayjs,
  onMarkAppointmentNotificationAsRead: (
    appointmentNotification: AppointmentNotificationApiResponse,
  ) => void,
) {
  const isUnreadAppointmentNotification =
    appointmentNotification.readAt === null
  const appointmentNotificationColorPalette =
    appointmentNotificationTypeColorPalette[appointmentNotification.type]
  const appointmentNotificationActionLabel =
    appointmentNotificationTypeActionLabel[appointmentNotification.type]
  const appointmentNotificationElapsedTime =
    formatAppointmentNotificationElapsedTime(
      appointmentNotification.occurredAt,
      notificationsCurrentTime,
    )
  const appointmentScheduleDay = formatAppointmentNotificationScheduleDay(
    appointmentNotification.startsAt,
    appointmentNotification.timezone,
    notificationsCurrentTime,
  )
  const appointmentScheduleTime = formatAppointmentNotificationTime(
    appointmentNotification.startsAt,
    appointmentNotification.timezone,
  )
  const previousAppointmentScheduleDay =
    appointmentNotification.previousStartsAt
      ? formatAppointmentNotificationScheduleDay(
          appointmentNotification.previousStartsAt,
          appointmentNotification.timezone,
          notificationsCurrentTime,
        )
      : null
  const appointmentScheduleLabel = previousAppointmentScheduleDay
    ? `${previousAppointmentScheduleDay} → ${appointmentScheduleDay} ${appointmentScheduleTime}`
    : `${appointmentScheduleDay} ${appointmentScheduleTime}`
  const appointmentNotificationSummary = `${appointmentNotificationActionLabel} · ${appointmentNotification.serviceName} · ${appointmentScheduleLabel}`

  const markAppointmentNotificationAsReadBySwipe = (
    _dragEvent: MouseEvent | TouchEvent | PointerEvent,
    swipeInfo: PanInfo,
  ) => {
    const hasSwipedToRead = swipeInfo.offset.x <= SWIPE_TO_READ_OFFSET

    if (!hasSwipedToRead) {
      return
    }

    onMarkAppointmentNotificationAsRead(appointmentNotification)
  }

  return {
    isUnreadAppointmentNotification,
    appointmentNotificationColorPalette,
    appointmentNotificationElapsedTime,
    appointmentNotificationSummary,
    markAppointmentNotificationAsReadBySwipe,
  }
}
