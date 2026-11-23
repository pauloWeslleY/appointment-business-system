import dayjs, { type Dayjs } from 'dayjs'
import isoWeek from 'dayjs/plugin/isoWeek'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'

import {
  AppointmentPeriod,
  type AppointmentPeriodType,
} from '../constants/appointment-period'

dayjs.extend(utc)
dayjs.extend(timezone)
dayjs.extend(isoWeek)

export interface AppointmentPeriodRange {
  from: string
  to: string
}

export const formatPeriodRange = (
  periodStart: Dayjs,
  periodEnd: Dayjs,
): AppointmentPeriodRange => ({
  from: periodStart.format('YYYY-MM-DD'),
  to: periodEnd.format('YYYY-MM-DD'),
})

export const periodRangeFilter = (establishmentTimezone: string) => {
  const today = dayjs().tz(establishmentTimezone).utc(true).locale('pt-br')
  const thisMonday = today.startOf('isoWeek')
  const nextMonday = thisMonday.add(1, 'week')
  const nextMonthStart = today.add(1, 'month').startOf('month')

  const dateResetFilterPicker = formatPeriodRange(today, today.add(1, 'month'))
  const filterDateCurrentMonth = formatPeriodRange(
    today.startOf('month'),
    today.endOf('month'),
  )
  const filterDateThisWeek = formatPeriodRange(
    thisMonday,
    thisMonday.add(6, 'days'),
  )
  const filterDateNextWeek = formatPeriodRange(
    nextMonday,
    nextMonday.add(6, 'days'),
  )
  const filterDateNextSevenDays = formatPeriodRange(today, today.add(6, 'days'))
  const filterDateNextThirtyDays = formatPeriodRange(
    today,
    today.add(29, 'days'),
  )
  const filterDateNextMonth = formatPeriodRange(
    nextMonthStart,
    nextMonthStart.endOf('month'),
  )

  return {
    today,
    dateResetFilterPicker,
    filterDateCurrentMonth,
    filterDateThisWeek,
    filterDateNextWeek,
    filterDateNextSevenDays,
    filterDateNextThirtyDays,
    filterDateNextMonth,
  }
}

export function appointmentPeriodRange(
  period: AppointmentPeriodType,
  establishmentTimezone: string,
): AppointmentPeriodRange {
  const { today, filterDateThisWeek, filterDateNextThirtyDays } =
    periodRangeFilter(establishmentTimezone)

  const tomorrow = today.add(1, 'day')

  const periodsRange: Record<AppointmentPeriodType, AppointmentPeriodRange> = {
    [AppointmentPeriod.TODAY]: formatPeriodRange(today, today),
    [AppointmentPeriod.TOMORROW]: formatPeriodRange(tomorrow, tomorrow),
    [AppointmentPeriod.THIS_WEEK]: filterDateThisWeek,
    [AppointmentPeriod.NEXT_THIRTY_DAYS]: filterDateNextThirtyDays,
  }

  return periodsRange[period]
}

export function isAppointmentPeriodSelected(
  periodRange: AppointmentPeriodRange,
  selectedRange: AppointmentPeriodRange,
): boolean {
  const isSameStart = periodRange.from === selectedRange.from
  const isSameEnd = periodRange.to === selectedRange.to
  return isSameStart && isSameEnd
}
