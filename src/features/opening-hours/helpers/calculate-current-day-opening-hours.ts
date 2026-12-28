import dayjs from 'dayjs'

interface IOpeningHour {
  day: number
  intervals: {
    open: string
    close: string
  }[]
}

const validateTime = (intervals: IOpeningHour['intervals'], time: string) =>
  time >= intervals[0].open && time <= intervals[0].close

export const formatBusinessHours = (intervals: IOpeningHour['intervals']) =>
  intervals.some((item) => item.open === '00:00' && item.close === '23:59')

export const calculateCurrentDayOpeningHours = (
  openingHours: IOpeningHour[],
  timeNow: string,
) => {
  if (openingHours.length === 0) {
    return false
  }

  const intervals = openingHours.map((item) => item.intervals).flat()
  return validateTime(intervals, timeNow)
}

export const currentDayOpeningHours = (openingHours: IOpeningHour) => {
  const currentDate = dayjs()
  const currentDay = currentDate.day()

  if (openingHours.day !== currentDay) {
    return false
  }

  const timeNow = currentDate.format('HH:mm')
  return validateTime(openingHours.intervals, timeNow)
}
