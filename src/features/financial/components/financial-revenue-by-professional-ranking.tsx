import { Card, EmptyState, Skeleton, VStack } from '@chakra-ui/react'
import { UserCogIcon } from 'lucide-react'

import { cardSectionCss, skeletonCss } from '@/theme/styles/global-styles'

import { useFinancialRevenueByProfessional } from '../hooks/use-financial-revenue-by-professional'
import FinancialQueryErrorAlert from './financial-query-error-alert'
import FinancialRevenueRankingTable from './financial-revenue-ranking-table'

const FinancialRevenueByProfessionalRanking = () => {
  const {
    professionalRevenueRankingRows,
    financialRevenueByProfessionalError,
    isLoadingFinancialRevenueByProfessional,
    isRefreshingFinancialRevenueByProfessional,
    isProfessionalRankingAvailable,
    hasProfessionalRevenueRankingRows,
    retryFinancialRevenueByProfessional,
  } = useFinancialRevenueByProfessional()

  if (!isProfessionalRankingAvailable) {
    return null
  }

  return (
    <Card.Root variant="outline" css={cardSectionCss} minW="0">
      <Card.Header p="2">
        <Card.Title>Faturamento por profissional</Card.Title>
        <Card.Description>
          Profissionais ordenados pelo faturamento realizado no período
        </Card.Description>
      </Card.Header>
      <Card.Body
        p="2"
        opacity={isRefreshingFinancialRevenueByProfessional ? 0.6 : 1}
      >
        {financialRevenueByProfessionalError && (
          <FinancialQueryErrorAlert
            title="Não foi possível carregar o faturamento por profissional"
            financialQueryError={financialRevenueByProfessionalError}
            onRetryFinancialQuery={retryFinancialRevenueByProfessional}
          />
        )}

        {!financialRevenueByProfessionalError &&
          isLoadingFinancialRevenueByProfessional && (
            <Skeleton h="200px" css={skeletonCss} />
          )}

        {!financialRevenueByProfessionalError &&
          !isLoadingFinancialRevenueByProfessional &&
          !hasProfessionalRevenueRankingRows && (
            <EmptyState.Root size="sm">
              <EmptyState.Content>
                <EmptyState.Indicator>
                  <UserCogIcon />
                </EmptyState.Indicator>
                <VStack textAlign="center">
                  <EmptyState.Title>
                    Sem faturamento por profissional
                  </EmptyState.Title>
                  <EmptyState.Description>
                    Nenhum profissional teve atendimentos concluídos no período
                    ou filtros selecionados
                  </EmptyState.Description>
                </VStack>
              </EmptyState.Content>
            </EmptyState.Root>
          )}

        {!financialRevenueByProfessionalError &&
          !isLoadingFinancialRevenueByProfessional &&
          hasProfessionalRevenueRankingRows && (
            <FinancialRevenueRankingTable
              rankingNameColumnLabel="Profissional"
              revenueRankingRows={professionalRevenueRankingRows}
            />
          )}
      </Card.Body>
    </Card.Root>
  )
}

export default FinancialRevenueByProfessionalRanking
