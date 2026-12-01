import { Chart } from '@chakra-ui/charts'
import { Card, For } from '@chakra-ui/react'
import { Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts'

import { cardSectionCss } from '@/theme/styles/global-styles'

import { useFinancialRevenueEvolutionChart } from '../hooks/use-financial-revenue-evolution-chart'
import type { GetFinancialRevenueEvolutionApiResponse } from '../types/financial-api.type'

interface FinancialRevenueEvolutionChartProps {
  financialRevenueEvolution: GetFinancialRevenueEvolutionApiResponse
}

const FinancialRevenueEvolutionChart = ({
  financialRevenueEvolution,
}: FinancialRevenueEvolutionChartProps) => {
  const {
    revenueEvolutionChart,
    revenueEvolutionGranularityLabel,
    formatRevenueEvolutionValue,
  } = useFinancialRevenueEvolutionChart(financialRevenueEvolution)

  return (
    <Card.Root variant="outline" css={cardSectionCss}>
      <Card.Header p="2">
        <Card.Title>Evolução do faturamento</Card.Title>
        <Card.Description>
          Faturamento realizado {revenueEvolutionGranularityLabel}
        </Card.Description>
      </Card.Header>
      <Card.Body p="2">
        <Chart.Root
          minW="0"
          w="full"
          maxH={{ base: '260px', xl: '320px' }}
          chart={revenueEvolutionChart}
        >
          <AreaChart data={revenueEvolutionChart.data} responsive>
            <CartesianGrid
              stroke={revenueEvolutionChart.color('border.muted')}
              vertical={false}
            />
            <XAxis
              axisLine={false}
              tickLine={false}
              dataKey={revenueEvolutionChart.key('bucketLabel')}
              interval="preserveStartEnd"
              minTickGap={24}
              tickMargin={8}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              width={80}
              tickFormatter={formatRevenueEvolutionValue}
            />
            <Tooltip
              animationDuration={100}
              cursor={{ stroke: revenueEvolutionChart.color('border') }}
              content={
                <Chart.Tooltip
                  formatter={(revenueValue) =>
                    formatRevenueEvolutionValue(revenueValue)
                  }
                />
              }
            />
            <For each={revenueEvolutionChart.series}>
              {(revenueSeries) => (
                <Area
                  key={revenueSeries.name}
                  type="monotone"
                  isAnimationActive={false}
                  dataKey={revenueEvolutionChart.key(revenueSeries.name)}
                  fill={revenueEvolutionChart.color(revenueSeries.color)}
                  fillOpacity={0.2}
                  stroke={revenueEvolutionChart.color(revenueSeries.color)}
                  strokeWidth={2}
                />
              )}
            </For>
          </AreaChart>
        </Chart.Root>
      </Card.Body>
    </Card.Root>
  )
}

export default FinancialRevenueEvolutionChart
