import dayjs from 'dayjs'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'

import {
  calculateCurrentDayOpeningHours,
  formatBusinessHours,
} from '@/features/opening-hours/helpers/calculate-current-day-opening-hours'

import type { EstablishmentOrganizationProfileApiResponse } from '../types/get-establishment-api.response.type'

dayjs.extend(utc)
dayjs.extend(timezone)

const getEstablishmentCurrentDate = (establishmentTimezone: string) => {
  try {
    return dayjs().tz(establishmentTimezone)
  } catch {
    return null
  }
}

const formattedLabelDayWeek = (dayOfWeek: string) => {
  const firstLetterDayOfWeekFormatted = dayOfWeek.charAt(0).toUpperCase()
  return `${firstLetterDayOfWeekFormatted}${dayOfWeek.slice(1)}`
}

export const validateOpeningHoursEstablishment = (
  establishment?: Pick<
    EstablishmentOrganizationProfileApiResponse,
    'openingHours' | 'timezone'
  >,
) => {
  const erroMessage = 'Sem horário de funcionamento'

  if (!establishment) {
    return {
      establishmentOpen: false,
      openingHours: erroMessage,
    }
  }

  const establishmentCurrentDate = getEstablishmentCurrentDate(
    establishment.timezone,
  )

  if (!establishmentCurrentDate) {
    return {
      establishmentOpen: false,
      openingHours: 'Fuso horário do estabelecimento inválido',
    }
  }

  const filteredOpeningHours = establishment.openingHours.filter(
    (item) => item.day === establishmentCurrentDate.day(),
  )

  if (filteredOpeningHours.length === 0) {
    return {
      establishmentOpen: false,
      openingHours: erroMessage,
    }
  }

  const establishmentOpen = calculateCurrentDayOpeningHours(
    filteredOpeningHours,
    establishmentCurrentDate.format('HH:mm'),
  )

  const dayOfWeek = establishmentCurrentDate
    .toDate()
    .toLocaleDateString('pt-BR', {
      weekday: 'short',
      timeZone: establishment.timezone,
    })

  const intervals = filteredOpeningHours.map((item) => item.intervals).flat()
  const hoursOpening = intervals.map((item) => `${item.open} às ${item.close}`)
  const textHoursEstablishment = hoursOpening.join(', ')
  const isAllDay = formatBusinessHours(intervals)

  const openingHoursText = isAllDay
    ? '24 horas'
    : `das ${textHoursEstablishment}`

  const textInformative = establishmentOpen ? 'Aberto' : 'Fechado'
  const dayOfWeekFormatted = formattedLabelDayWeek(dayOfWeek)

  const openingHours = `${dayOfWeekFormatted} ${textInformative} ${openingHoursText}`

  return {
    establishmentOpen,
    openingHours,
  }
}
