import {
  Card,
  EmptyState,
  For,
  SimpleGrid,
  Skeleton,
  VStack,
} from '@chakra-ui/react'
import { ChartNoAxesCombinedIcon } from 'lucide-react'

import { cardSectionCss, skeletonCss } from '@/theme/styles/global-styles'

import FinancialQueryErrorAlert from '../components/financial-query-error-alert'
import FinancialRevenueEvolutionChart from '../components/financial-revenue-evolution-chart'
import FinancialWeekdayRevenueChart from '../components/financial-weekday-revenue-chart'
import { useFinancialRevenueEvolution } from '../hooks/use-financial-revenue-evolution'

const FinancialRevenueEvolutionPage = () => {
  const {
    financialRevenueEvolution,
    financialRevenueEvolutionError,
    isLoadingFinancialRevenueEvolution,
    isRefreshingFinancialRevenueEvolution,
    hasFinancialRevenueEvolution,
    retryFinancialRevenueEvolution,
  } = useFinancialRevenueEvolution()

  if (financialRevenueEvolutionError) {
    return (
      <FinancialQueryErrorAlert
        title="Não foi possível carregar a evolução do faturamento"
        financialQueryError={financialRevenueEvolutionError}
        onRetryFinancialQuery={retryFinancialRevenueEvolution}
      />
    )
  }

  if (isLoadingFinancialRevenueEvolution || !financialRevenueEvolution) {
    return (
      <SimpleGrid columns={{ base: 1, xl: 2 }} gap="4">
        <For each={['revenue-evolution', 'weekday-revenue']}>
          {(revenueChartSkeleton) => (
            <Skeleton key={revenueChartSkeleton} h="360px" css={skeletonCss} />
          )}
        </For>
      </SimpleGrid>
    )
  }

  if (!hasFinancialRevenueEvolution) {
    return (
      <Card.Root variant="outline" css={cardSectionCss}>
        <EmptyState.Root>
          <EmptyState.Content>
            <EmptyState.Indicator>
              <ChartNoAxesCombinedIcon />
            </EmptyState.Indicator>
            <VStack textAlign="center">
              <EmptyState.Title>Sem faturamento realizado</EmptyState.Title>
              <EmptyState.Description>
                Não há atendimentos concluídos no período ou filtros
                selecionados
              </EmptyState.Description>
            </VStack>
          </EmptyState.Content>
        </EmptyState.Root>
      </Card.Root>
    )
  }

  return (
    <SimpleGrid
      columns={{ base: 1, xl: 2 }}
      gap="4"
      opacity={isRefreshingFinancialRevenueEvolution ? 0.6 : 1}
    >
      <FinancialRevenueEvolutionChart
        financialRevenueEvolution={financialRevenueEvolution}
      />
      <FinancialWeekdayRevenueChart
        financialRevenueEvolution={financialRevenueEvolution}
      />
    </SimpleGrid>
  )
}

export default FinancialRevenueEvolutionPage
