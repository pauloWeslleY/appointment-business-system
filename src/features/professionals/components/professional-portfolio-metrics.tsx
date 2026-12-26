import {
  Alert,
  Button,
  For,
  SimpleGrid,
  Skeleton,
  Stat,
} from '@chakra-ui/react'

import { useProfessionalPortfolioMetricsCards } from '../hooks/use-professional-portfolio-metrics-cards'

const ProfessionalPortfolioMetrics = () => {
  const {
    professionalMetricsCards,
    professionalMetricsSkeletonCards,
    isLoadingProfessionalMetricsCards,
    professionalMetricsError,
    retryProfessionalMetrics,
  } = useProfessionalPortfolioMetricsCards()

  if (professionalMetricsError) {
    return (
      <Alert.Root status="error" rounded="lg">
        <Alert.Indicator />
        <Alert.Title>{professionalMetricsError.message}</Alert.Title>
        <Button rounded="lg" onClick={retryProfessionalMetrics} size="sm">
          Tentar novamente
        </Button>
      </Alert.Root>
    )
  }

  if (isLoadingProfessionalMetricsCards) {
    return (
      <SimpleGrid
        columns={{ base: 1, sm: 2, xl: 4 }}
        gap="4"
        w="full"
        role="status"
        aria-label="Carregando indicadores do profissional"
      >
        <For each={professionalMetricsSkeletonCards}>
          {(professionalMetricSkeletonIndex) => (
            <Skeleton
              key={professionalMetricSkeletonIndex}
              h="24"
              rounded="xl"
            />
          )}
        </For>
      </SimpleGrid>
    )
  }

  return (
    <SimpleGrid columns={{ base: 1, sm: 2, xl: 4 }} gap="4" w="full">
      <For each={professionalMetricsCards}>
        {(professionalMetricCard) => (
          <Stat.Root
            key={professionalMetricCard.title}
            p="4"
            rounded="xl"
            bg={{ base: 'gray.50', _dark: 'gray.950/40' }}
            outlineWidth="1px"
            outlineStyle="solid"
            outlineColor={{ base: 'gray.200', _dark: 'secondary.500/20' }}
          >
            <Stat.Label>{professionalMetricCard.title}</Stat.Label>
            <Stat.ValueText>{professionalMetricCard.value}</Stat.ValueText>
            <Stat.HelpText color="app.fgMuted">
              {professionalMetricCard.helpText}
            </Stat.HelpText>
          </Stat.Root>
        )}
      </For>
    </SimpleGrid>
  )
}

export default ProfessionalPortfolioMetrics
