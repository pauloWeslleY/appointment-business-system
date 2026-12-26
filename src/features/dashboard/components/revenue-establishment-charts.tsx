import { Chart } from '@chakra-ui/charts'
import { For, Text } from '@chakra-ui/react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  Legend,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { formatCurrencyInCents } from '@/shared/utils/formatted-price'

import { useRevenueEstablishmentCharts } from '../hooks/use-revenue-establishment-charts'
import type { RevenueDashboardApiResponse } from '../types/get-revenue-dashboard.api.type'

interface RevenueEstablishmentChartsProps {
  revenue: RevenueDashboardApiResponse
}

const RevenueEstablishmentCharts = ({
  revenue,
}: RevenueEstablishmentChartsProps) => {
  const {
    chartRevenue,
    revenueIfExists,
    verifyNumber,
    chartTooltipFormatter,
    formattedLabelList,
    formatterLabelChartTooltip,
  } = useRevenueEstablishmentCharts(revenue)

  if (!revenueIfExists) {
    return (
      <Text textAlign="center" color="gray.400">
        Não há dados de receita para esse período.
      </Text>
    )
  }

  return (
    <Chart.Root
      minW="0"
      w="full"
      maxH={{ base: '300px', xl: '360px' }}
      chart={chartRevenue}
    >
      <BarChart data={chartRevenue.data} responsive>
        <CartesianGrid
          stroke={chartRevenue.color('border.muted')}
          vertical={false}
        />

        <XAxis
          axisLine={false}
          tickLine={false}
          dataKey={chartRevenue.key('date')}
          interval="preserveStartEnd"
          minTickGap={24}
          tickMargin={8}
        />

        <YAxis
          yAxisId="left"
          axisLine={false}
          tickLine={false}
          width={40}
          tickFormatter={(value) => String(value)}
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          axisLine={false}
          tickLine={false}
          width={60}
          tickFormatter={(value) => formatCurrencyInCents(Number(value))}
        />

        <Tooltip
          cursor={{
            fill: chartRevenue.color('bg.muted'),
          }}
          animationDuration={100}
          content={
            <Chart.Tooltip
              formatter={(value, name) => chartTooltipFormatter(value, name)}
              labelFormatter={(label, payload) =>
                formatterLabelChartTooltip(label, payload)
              }
            />
          }
        />
        <Legend content={<Chart.Legend />} />

        <For each={chartRevenue.series}>
          {(item) => (
            <Bar
              key={item.name}
              isAnimationActive={false}
              dataKey={chartRevenue.key(item.name)}
              fill={chartRevenue.color(item.color)}
              stroke={chartRevenue.color(item.color)}
              yAxisId={item.name === 'revenue' ? 'right' : 'left'}
            >
              <LabelList
                position="top"
                dataKey={chartRevenue.key(item.name)}
                formatter={(label) => formattedLabelList(label, item.name)}
                style={{
                  fontWeight: 600,
                  fill: chartRevenue.color('fg'),
                }}
                content={({ x = 0, y = 0, width = 0, value, textAnchor }) => {
                  const n = verifyNumber(value ?? 0)
                  if (!Number.isFinite(n) || Math.abs(n) < 0.01) return null

                  const shift = item.name === 'revenue' ? +8 : -8
                  const text =
                    item.name === 'revenue'
                      ? formatCurrencyInCents(n)
                      : String(n)
                  const verifyWidth = verifyNumber(width)
                  const positionY = verifyNumber(y)
                  const positionX = verifyNumber(x)
                  const posY = positionY - 6
                  const posX = positionX + verifyWidth / 2 + shift

                  return (
                    <text
                      x={posX}
                      y={posY}
                      textAnchor={textAnchor ?? 'middle'}
                      fontWeight={600}
                      fill={chartRevenue.color('fg')}
                    >
                      {text}
                    </text>
                  )
                }}
              />
            </Bar>
          )}
        </For>
      </BarChart>
    </Chart.Root>
  )
}

export default RevenueEstablishmentCharts
