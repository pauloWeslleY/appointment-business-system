import type { Dayjs } from 'dayjs'

import type { AppointmentNotificationApiResponse } from '../types/appointment-notification.api.type'
import {
  formatAppointmentNotificationElapsedDescription,
  formatAppointmentNotificationScheduleDay,
  formatAppointmentNotificationTime,
  formatAppointmentNotificationWeekdayDate,
  formatAppointmentNotificationWeekdayTime,
} from './format-appointment-notification-dates'

const DESCRIPTION_SEPARATOR = ' · '

function buildAppointmentNotificationSchedule(
  appointmentNotification: AppointmentNotificationApiResponse,
) {
  const { startsAt, previousStartsAt, timezone } = appointmentNotification

  if (previousStartsAt) {
    const previousSchedule = formatAppointmentNotificationWeekdayTime(
      previousStartsAt,
      timezone,
    )
    const currentSchedule = formatAppointmentNotificationWeekdayTime(
      startsAt,
      timezone,
    )

    return `${previousSchedule} → ${currentSchedule}`
  }

  const scheduleDate = formatAppointmentNotificationWeekdayDate(
    startsAt,
    timezone,
  )
  const scheduleTime = formatAppointmentNotificationTime(startsAt, timezone)

  return `${scheduleDate}${DESCRIPTION_SEPARATOR}${scheduleTime}`
}

export function buildAppointmentNotificationMenuDescription(
  appointmentNotification: AppointmentNotificationApiResponse,
  currentTime: Dayjs,
) {
  const descriptionParts = [
    buildAppointmentNotificationSchedule(appointmentNotification),
    appointmentNotification.professionalName,
    formatAppointmentNotificationElapsedDescription(
      appointmentNotification.occurredAt,
      currentTime,
    ),
  ]

  return descriptionParts
    .filter((descriptionPart) => descriptionPart !== null)
    .join(DESCRIPTION_SEPARATOR)
}

export function buildAppointmentNotificationToastDescription(
  appointmentNotification: AppointmentNotificationApiResponse,
  currentTime: Dayjs,
) {
  const { customerName, serviceName, professionalName, startsAt, timezone } =
    appointmentNotification
  const scheduleDay = formatAppointmentNotificationScheduleDay(
    startsAt,
    timezone,
    currentTime,
  )
  const scheduleTime = formatAppointmentNotificationTime(startsAt, timezone)
  const schedule = professionalName
    ? `${scheduleDay} ${scheduleTime} com ${professionalName}`
    : `${scheduleDay} ${scheduleTime}`

  return [customerName, serviceName, schedule].join(DESCRIPTION_SEPARATOR)
}
