import {
  Badge,
  Flex,
  For,
  HStack,
  Icon,
  SimpleGrid,
  Skeleton,
  Stack,
  Stat,
  Text,
} from '@chakra-ui/react'
import { TrendingDownIcon, TrendingUpIcon } from 'lucide-react'

import { skeletonCss } from '@/theme/styles/global-styles'

import { useFinancialOverviewStats } from '../hooks/use-financial-overview-stats'
import { FinancialRevenueTrend } from '../types/financial-revenue-trend.type'
import FinancialQueryErrorAlert from './financial-query-error-alert'

const FinancialOverviewStats = () => {
  const {
    financialOverviewStats,
    financialOverviewError,
    isLoadingFinancialOverview,
    isRefreshingFinancialOverview,
    realizedRevenueTrend,
    realizedRevenueTrendColorPalette,
    formattedRealizedRevenueVariation,
    financialComparisonDescription,
    retryFinancialOverview,
  } = useFinancialOverviewStats()

  if (financialOverviewError) {
    return (
      <FinancialQueryErrorAlert
        title="Não foi possível carregar os indicadores financeiros"
        financialQueryError={financialOverviewError}
        onRetryFinancialQuery={retryFinancialOverview}
      />
    )
  }

  if (isLoadingFinancialOverview) {
    return (
      <SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} gap="4" w="full">
        <For each={['realized', 'forecast', 'ticket', 'cancelled']}>
          {(financialStatSkeleton) => (
            <Skeleton key={financialStatSkeleton} h="120px" css={skeletonCss} />
          )}
        </For>
      </SimpleGrid>
    )
  }

  return (
    <Stack gap="2" opacity={isRefreshingFinancialOverview ? 0.6 : 1}>
      <SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} gap="4" w="full">
        <For each={financialOverviewStats}>
          {(financialOverviewStat) => (
            <Stat.Root
              key={financialOverviewStat.title}
              p="4"
              shadow="xs"
              rounded="xl"
              bg={{ base: 'white', _dark: 'gray.950/40' }}
              outlineWidth="1px"
              outlineStyle="solid"
              outlineColor={{ base: 'gray.200', _dark: 'secondary.500/20' }}
              borderLeftWidth="5px"
              borderLeftColor={`${financialOverviewStat.colorPalette}.500`}
            >
              <HStack justify="space-between">
                <Stat.Label>{financialOverviewStat.title}</Stat.Label>
                <Flex
                  boxSize="8"
                  align="center"
                  justify="center"
                  rounded="full"
                  bg={`${financialOverviewStat.colorPalette}.500/15`}
                >
                  <Icon
                    as={financialOverviewStat.icon}
                    boxSize="4"
                    color={`${financialOverviewStat.colorPalette}.500`}
                  />
                </Flex>
              </HStack>
              <Stat.ValueText>{financialOverviewStat.value}</Stat.ValueText>
              <Stat.HelpText>{financialOverviewStat.helpText}</Stat.HelpText>
            </Stat.Root>
          )}
        </For>
      </SimpleGrid>

      <HStack gap="2" flexWrap="wrap">
        <Badge
          variant="subtle"
          rounded="md"
          colorPalette={realizedRevenueTrendColorPalette}
        >
          {realizedRevenueTrend === FinancialRevenueTrend.UP && (
            <Icon as={TrendingUpIcon} boxSize="3.5" />
          )}
          {realizedRevenueTrend === FinancialRevenueTrend.DOWN && (
            <Icon as={TrendingDownIcon} boxSize="3.5" />
          )}
          {formattedRealizedRevenueVariation}
        </Badge>
        <Text textStyle="sm" color="fg.muted">
          Faturamento realizado de {financialComparisonDescription}, no mesmo
          intervalo decorrido.
        </Text>
      </HStack>
    </Stack>
  )
}

export default FinancialOverviewStats
