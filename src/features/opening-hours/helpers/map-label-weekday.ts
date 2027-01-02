import type { ListOpeningHoursSummaryApiResponse } from '../types/opening-hours-response.api.type'

type IntervalsType = ListOpeningHoursSummaryApiResponse['intervals']

export const mapLabelWeekday = (weekday: number) => {
  const labels: Record<number, string> = {
    0: 'Domingo',
    1: 'Segunda-feira',
    2: 'Terça-feira',
    3: 'Quarta-feira',
    4: 'Quinta-feira',
    5: 'Sexta-feira',
    6: 'Sábado',
  }

  return labels[weekday] ?? String(weekday)
}

export const mapLabelOpeningHoursIntervals = (intervals: IntervalsType) => {
  const formattedIntervals = intervals.map(
    (interval) => `${interval.open} - ${interval.close}`,
  )

  return formattedIntervals.join(', ')
}

export const mapLabelOpeningHoursIntervalsSummary = (
  intervals: IntervalsType,
) => {
  return intervals.reduce<IntervalsType[number]>(
    (summary, interval) => {
      summary.open += `Aberto: ${interval.open}`
      summary.close += `Fechado: ${interval.close}`
      return summary
    },
    {
      open: '',
      close: '',
    },
  )
}
