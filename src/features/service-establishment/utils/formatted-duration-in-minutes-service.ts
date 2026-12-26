import dayjs from 'dayjs'
import duration from 'dayjs/plugin/duration'
dayjs.extend(duration)

export function formatDurationService(durationInMinutes: number) {
  const serviceDuration = dayjs.duration(durationInMinutes, 'minute')
  const durationInHours = Math.floor(serviceDuration.asHours())
  const durationMinutes = serviceDuration.minutes()
  return {
    hours: durationInHours,
    minutes: durationMinutes,
  }
}

export function formattedDurationInMinutesService(durationInMinutes: number) {
  if (durationInMinutes === 0) {
    return '0h 0m'
  }
  const { hours, minutes } = formatDurationService(durationInMinutes)
  const validDurationInHours = hours > 0
  const validDurationInMinutes = minutes > 0

  if (!validDurationInHours && !validDurationInMinutes) {
    return '0h 0min'
  }

  if (validDurationInHours && !validDurationInMinutes) {
    return `${hours}h`
  }

  if (!validDurationInHours && validDurationInMinutes) {
    return `${minutes}min`
  }

  return `${hours}h ${minutes}min`
}
