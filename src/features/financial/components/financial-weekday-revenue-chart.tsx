import { Chart } from '@chakra-ui/charts'
import { Card, For, HStack, Stack } from '@chakra-ui/react'
import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts'

import ViewModeToggle from '@/components/layout/view-mode-toggle/view-mode-toggle'
import { cardSectionCss } from '@/theme/styles/global-styles'

import { FINANCIAL_WEEKDAY_METRIC_OPTIONS } from '../constants/financial-weekday-metric-options'
import { useFinancialWeekdayRevenueChart } from '../hooks/use-financial-weekday-revenue-chart'
import type { GetFinancialRevenueEvolutionApiResponse } from '../types/financial-api.type'

interface FinancialWeekdayRevenueChartProps {
  financialRevenueEvolution: GetFinancialRevenueEvolutionApiResponse
}

const FinancialWeekdayRevenueChart = ({
  financialRevenueEvolution,
}: FinancialWeekdayRevenueChartProps) => {
  const {
    weekdayRevenueChart,
    selectedWeekdayMetric,
    selectWeekdayMetric,
    formatWeekdayRevenueValue,
  } = useFinancialWeekdayRevenueChart(financialRevenueEvolution)

  return (
    <Card.Root variant="outline" css={cardSectionCss}>
      <Card.Header p="2">
        <HStack justify="space-between" align="start" flexWrap="wrap" gap="2">
          <Stack gap="1">
            <Card.Title>Faturamento por dia da semana</Card.Title>
            <Card.Description>
              A média considera quantas vezes cada dia ocorreu no período
            </Card.Description>
          </Stack>
          <ViewModeToggle
            options={FINANCIAL_WEEKDAY_METRIC_OPTIONS}
            value={selectedWeekdayMetric}
            onValueChange={selectWeekdayMetric}
          />
        </HStack>
      </Card.Header>
      <Card.Body p="2">
        <Chart.Root
          minW="0"
          w="full"
          maxH={{ base: '260px', xl: '320px' }}
          chart={weekdayRevenueChart}
        >
          <BarChart data={weekdayRevenueChart.data} responsive>
            <CartesianGrid
              stroke={weekdayRevenueChart.color('border.muted')}
              vertical={false}
            />
            <XAxis
              axisLine={false}
              tickLine={false}
              dataKey={weekdayRevenueChart.key('weekdayLabel')}
              tickMargin={8}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              width={80}
              tickFormatter={formatWeekdayRevenueValue}
            />
            <Tooltip
              animationDuration={100}
              cursor={{ fill: weekdayRevenueChart.color('bg.muted') }}
              content={
                <Chart.Tooltip
                  formatter={(revenueValue) =>
                    formatWeekdayRevenueValue(revenueValue)
                  }
                />
              }
            />
            <For each={weekdayRevenueChart.series}>
              {(weekdayRevenueSeries) => (
                <Bar
                  key={weekdayRevenueSeries.name}
                  isAnimationActive={false}
                  radius={[6, 6, 0, 0]}
                  dataKey={weekdayRevenueChart.key(weekdayRevenueSeries.name)}
                  fill={weekdayRevenueChart.color(weekdayRevenueSeries.color)}
                />
              )}
            </For>
          </BarChart>
        </Chart.Root>
      </Card.Body>
    </Card.Root>
  )
}

export default FinancialWeekdayRevenueChart
