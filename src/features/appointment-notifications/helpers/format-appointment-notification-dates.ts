import dayjs, { type Dayjs } from 'dayjs'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'

dayjs.extend(utc)
dayjs.extend(timezone)

const MINUTES_IN_HOUR = 60
const HOURS_IN_DAY = 24
const NEARBY_SCHEDULE_DAYS = 6

function capitalizeFirstLetter(text: string) {
  return `${text.charAt(0).toUpperCase()}${text.slice(1)}`
}

function toEstablishmentTime(date: string, establishmentTimezone: string) {
  return dayjs(date).tz(establishmentTimezone)
}

export function formatAppointmentNotificationElapsedTime(
  occurredAt: string,
  currentTime: Dayjs,
) {
  const occurredTime = dayjs(occurredAt)
  const elapsedMinutes = currentTime.diff(occurredTime, 'minute')
  const elapsedHours = currentTime.diff(occurredTime, 'hour')
  const isYesterday = occurredTime.isSame(currentTime.subtract(1, 'day'), 'day')

  if (elapsedMinutes < 1) {
    return 'agora'
  }

  if (elapsedMinutes < MINUTES_IN_HOUR) {
    return `${elapsedMinutes} min`
  }

  if (elapsedHours < HOURS_IN_DAY) {
    return `${elapsedHours} h`
  }

  if (isYesterday) {
    return 'ontem'
  }

  return occurredTime.format('DD/MM')
}

export function formatAppointmentNotificationScheduleDay(
  date: string,
  establishmentTimezone: string,
  currentTime: Dayjs,
) {
  const scheduleTime = toEstablishmentTime(date, establishmentTimezone)
  const establishmentToday = currentTime.tz(establishmentTimezone)
  const isToday = scheduleTime.isSame(establishmentToday, 'day')
  const distanceInDays = Math.abs(
    scheduleTime.startOf('day').diff(establishmentToday.startOf('day'), 'day'),
  )
  const isNearbySchedule = distanceInDays <= NEARBY_SCHEDULE_DAYS

  if (isToday) {
    return 'hoje'
  }

  if (isNearbySchedule) {
    return scheduleTime.format('ddd')
  }

  return scheduleTime.format('DD/MM')
}

export function formatAppointmentNotificationTime(
  date: string,
  establishmentTimezone: string,
) {
  return toEstablishmentTime(date, establishmentTimezone).format('HH:mm')
}

export function formatAppointmentNotificationLongDay(
  date: string,
  establishmentTimezone: string,
) {
  const longDay = toEstablishmentTime(date, establishmentTimezone).format(
    'ddd, DD MMM',
  )

  return capitalizeFirstLetter(longDay)
}

export function formatAppointmentNotificationTimeRange(
  startsAt: string,
  endsAt: string,
  establishmentTimezone: string,
) {
  const startTime = formatAppointmentNotificationTime(
    startsAt,
    establishmentTimezone,
  )
  const endTime = formatAppointmentNotificationTime(
    endsAt,
    establishmentTimezone,
  )

  return `${startTime} – ${endTime}`
}

export function formatAppointmentNotificationOccurredAt(
  occurredAt: string,
  establishmentTimezone: string,
  currentTime: Dayjs,
) {
  const occurredTime = toEstablishmentTime(occurredAt, establishmentTimezone)
  const isToday = occurredTime.isSame(
    currentTime.tz(establishmentTimezone),
    'day',
  )

  if (isToday) {
    return `hoje, ${occurredTime.format('HH:mm')}`
  }

  return occurredTime.format('DD MMM, HH:mm')
}

export function formatAppointmentNotificationElapsedDescription(
  occurredAt: string,
  currentTime: Dayjs,
) {
  const elapsedTime = formatAppointmentNotificationElapsedTime(
    occurredAt,
    currentTime,
  )
  const elapsedMinutes = currentTime.diff(dayjs(occurredAt), 'minute')
  const isMeasuredElapsedTime =
    elapsedMinutes >= 1 && elapsedMinutes < MINUTES_IN_HOUR * HOURS_IN_DAY

  if (isMeasuredElapsedTime) {
    return `há ${elapsedTime}`
  }

  return elapsedTime
}

export function formatAppointmentNotificationWeekdayDate(
  date: string,
  establishmentTimezone: string,
) {
  const weekdayDate = toEstablishmentTime(date, establishmentTimezone).format(
    'ddd DD/MM',
  )

  return capitalizeFirstLetter(weekdayDate)
}

export function formatAppointmentNotificationWeekdayTime(
  date: string,
  establishmentTimezone: string,
) {
  const weekdayTime = toEstablishmentTime(date, establishmentTimezone).format(
    'ddd HH:mm',
  )

  return capitalizeFirstLetter(weekdayTime)
}

export function formatAppointmentNotificationAgendaDate(
  date: string,
  establishmentTimezone: string,
) {
  return toEstablishmentTime(date, establishmentTimezone).format('YYYY-MM-DD')
}
