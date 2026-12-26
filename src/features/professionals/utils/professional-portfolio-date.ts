import dayjs from 'dayjs'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'

dayjs.extend(utc)
dayjs.extend(timezone)

const PROFESSIONAL_PORTFOLIO_DATE_LOCALE = 'pt-br'

function toEstablishmentDate(isoDate: string, establishmentTimezone: string) {
  return dayjs(isoDate)
    .tz(establishmentTimezone)
    .locale(PROFESSIONAL_PORTFOLIO_DATE_LOCALE)
}

function capitalizeFirstLetter(text: string): string {
  return `${text.charAt(0).toUpperCase()}${text.slice(1)}`
}

export function formatProfessionalPortfolioMonthYear(
  isoDate: string,
  establishmentTimezone: string,
): string {
  return toEstablishmentDate(isoDate, establishmentTimezone).format('MMM YYYY')
}

export function formatProfessionalCustomerLastVisit(
  isoDate: string,
  establishmentTimezone: string,
): string {
  const lastVisitDate = toEstablishmentDate(isoDate, establishmentTimezone)
  const today = dayjs().tz(establishmentTimezone)
  const daysSinceLastVisit = today
    .startOf('day')
    .diff(lastVisitDate.startOf('day'), 'day')

  if (daysSinceLastVisit === 0) {
    return `${lastVisitDate.format('DD MMM')} · hoje`
  }

  const daysLabel = daysSinceLastVisit === 1 ? 'dia' : 'dias'

  return `${lastVisitDate.format('DD MMM')} · há ${daysSinceLastVisit} ${daysLabel}`
}

export function formatProfessionalCustomerNextAppointment(
  isoDate: string,
  establishmentTimezone: string,
): string {
  const nextAppointmentDate = toEstablishmentDate(
    isoDate,
    establishmentTimezone,
  )
  const today = dayjs().tz(establishmentTimezone)
  const isNextAppointmentToday = nextAppointmentDate.isSame(today, 'day')

  if (isNextAppointmentToday) {
    return `Hoje · ${nextAppointmentDate.format('HH:mm')}`
  }

  return capitalizeFirstLetter(nextAppointmentDate.format('ddd DD/MM · HH:mm'))
}
