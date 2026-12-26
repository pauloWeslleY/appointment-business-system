import dayjs from 'dayjs'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'

dayjs.extend(utc)
dayjs.extend(timezone)

function toEstablishmentDate(isoDate: string, establishmentTimezone: string) {
  return dayjs(isoDate).tz(establishmentTimezone).locale('pt-br')
}

function capitalizeFirstLetter(text: string): string {
  return `${text.charAt(0).toUpperCase()}${text.slice(1)}`
}

export function formatCustomerBirthdayLabel(birthDate: string): string {
  return `Aniversário ${dayjs.utc(birthDate).locale('pt-br').format('DD MMM')}`
}

export function formatCustomerSinceLabel(
  createdAt: string,
  establishmentTimezone: string,
): string {
  return `Cliente desde ${toEstablishmentDate(createdAt, establishmentTimezone).format('DD MMM YYYY')}`
}

export function formatCustomerAppointmentMonthKey(
  startsAt: string,
  establishmentTimezone: string,
): string {
  return toEstablishmentDate(startsAt, establishmentTimezone).format('YYYY-MM')
}

export function formatCustomerAppointmentMonthLabel(
  startsAt: string,
  establishmentTimezone: string,
): string {
  return toEstablishmentDate(startsAt, establishmentTimezone).format(
    'MMMM YYYY',
  )
}

export function formatCustomerAppointmentDayAndTime(
  startsAt: string,
  establishmentTimezone: string,
): string {
  return capitalizeFirstLetter(
    toEstablishmentDate(startsAt, establishmentTimezone).format(
      'ddd, DD MMM · HH:mm',
    ),
  )
}

export function formatCustomerAppointmentDurationInMinutes(
  startsAt: string,
  endsAt: string,
): number {
  return dayjs(endsAt).diff(dayjs(startsAt), 'minute')
}

export function formatCustomerLastConcludedAppointment(
  lastConcludedAppointmentAt: string,
  establishmentTimezone: string,
): string {
  return toEstablishmentDate(
    lastConcludedAppointmentAt,
    establishmentTimezone,
  ).format('DD MMM YYYY')
}

export function formatCustomerNextAppointmentCalendar(
  startsAt: string,
  establishmentTimezone: string,
) {
  const nextAppointmentDate = toEstablishmentDate(
    startsAt,
    establishmentTimezone,
  )

  return {
    monthLabel: nextAppointmentDate.format('MMM').toUpperCase(),
    dayLabel: nextAppointmentDate.format('DD'),
  }
}

export function formatCustomerNextAppointmentSchedule(
  startsAt: string,
  endsAt: string,
  establishmentTimezone: string,
): string {
  const nextAppointmentStart = toEstablishmentDate(
    startsAt,
    establishmentTimezone,
  )
  const nextAppointmentEnd = toEstablishmentDate(endsAt, establishmentTimezone)

  return `${capitalizeFirstLetter(nextAppointmentStart.format('dddd'))} · ${nextAppointmentStart.format('HH:mm')} – ${nextAppointmentEnd.format('HH:mm')}`
}
