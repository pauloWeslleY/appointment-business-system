import { useChart } from '@chakra-ui/charts'
import dayjs from 'dayjs'
import { type ReactNode, useMemo } from 'react'
import type { RenderableText, TooltipPayload } from 'recharts'
import type { Payload } from 'recharts/types/component/DefaultTooltipContent'

import { formatCurrencyInCents } from '@/shared/utils/formatted-price'

import {
  ChartBarName,
  type ChartBarNameType,
} from '../helpers/chart-bar-name-dashboard'
import type { RevenueDashboardApiResponse } from '../types/get-revenue-dashboard.api.type'

export function useRevenueEstablishmentCharts(
  dailyRevenue: RevenueDashboardApiResponse,
) {
  const chartData = useMemo(
    () =>
      dailyRevenue.map((item) => ({
        date: dayjs(item.date).format('DD/MM'),
        fullDate: item.date,
        appointments: item.appointments,
        revenue: item.revenue,
      })),
    [dailyRevenue],
  )

  const chartRevenue = useChart({
    data: chartData,
    series: [
      { name: 'appointments', color: 'emerald.solid', label: 'Agendamentos' },
      { name: 'revenue', color: 'primary.solid', label: 'Receita' },
    ],
  })

  const revenueIfExists = chartData.some(
    (item) => item.revenue > 0 || item.appointments > 0,
  )

  function verifyNumber<T>(value: T) {
    return typeof value === 'number' ? value : 0
  }

  function chartTooltipFormatter(value: any, name: any) {
    const chartBar: Record<ChartBarNameType, string> = {
      [ChartBarName.REVENUE]: formatCurrencyInCents(
        typeof value === 'number' ? value : Number(value ?? 0),
      ),
      [ChartBarName.APPOINTMENTS]: String(value),
    }

    return chartBar[name as ChartBarNameType]
  }

  function formatterLabelChartTooltip(
    label: ReactNode,
    payload: TooltipPayload | readonly Payload<string | number, string>[],
  ) {
    const full = payload?.[0]?.payload?.fullDate
    return full ? dayjs(full).format('DD/MM/YYYY') : label
  }

  function formattedLabelList(
    label: RenderableText,
    name?: 'date' | 'revenue' | 'appointments' | 'fullDate',
  ) {
    const revenue = typeof label === 'number' ? label : Number(label ?? 0)
    return name === 'revenue' ? formatCurrencyInCents(revenue) : String(revenue)
  }

  return {
    chartRevenue,
    revenueIfExists,
    verifyNumber,
    chartTooltipFormatter,
    formatterLabelChartTooltip,
    formattedLabelList,
  }
}
