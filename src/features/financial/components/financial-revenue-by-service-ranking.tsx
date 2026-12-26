import { Card, EmptyState, Skeleton, VStack } from '@chakra-ui/react'
import { BriefcaseBusinessIcon } from 'lucide-react'

import { cardSectionCss, skeletonCss } from '@/theme/styles/global-styles'

import { useFinancialRevenueByService } from '../hooks/use-financial-revenue-by-service'
import FinancialQueryErrorAlert from './financial-query-error-alert'
import FinancialRevenueRankingTable from './financial-revenue-ranking-table'

const FinancialRevenueByServiceRanking = () => {
  const {
    serviceRevenueRankingRows,
    financialRevenueByServiceError,
    isLoadingFinancialRevenueByService,
    isRefreshingFinancialRevenueByService,
    hasServiceRevenueRankingRows,
    retryFinancialRevenueByService,
  } = useFinancialRevenueByService()

  return (
    <Card.Root variant="outline" css={cardSectionCss} minW="0">
      <Card.Header p="2">
        <Card.Title>Faturamento por serviço</Card.Title>
        <Card.Description>
          Serviços ordenados pelo faturamento realizado no período
        </Card.Description>
      </Card.Header>
      <Card.Body
        p="2"
        opacity={isRefreshingFinancialRevenueByService ? 0.6 : 1}
      >
        {financialRevenueByServiceError && (
          <FinancialQueryErrorAlert
            title="Não foi possível carregar o faturamento por serviço"
            financialQueryError={financialRevenueByServiceError}
            onRetryFinancialQuery={retryFinancialRevenueByService}
          />
        )}

        {!financialRevenueByServiceError &&
          isLoadingFinancialRevenueByService && (
            <Skeleton h="200px" css={skeletonCss} />
          )}

        {!financialRevenueByServiceError &&
          !isLoadingFinancialRevenueByService &&
          !hasServiceRevenueRankingRows && (
            <EmptyState.Root size="sm">
              <EmptyState.Content>
                <EmptyState.Indicator>
                  <BriefcaseBusinessIcon />
                </EmptyState.Indicator>
                <VStack textAlign="center">
                  <EmptyState.Title>
                    Sem faturamento por serviço
                  </EmptyState.Title>
                  <EmptyState.Description>
                    Nenhum serviço teve atendimentos concluídos no período ou
                    filtros selecionados
                  </EmptyState.Description>
                </VStack>
              </EmptyState.Content>
            </EmptyState.Root>
          )}

        {!financialRevenueByServiceError &&
          !isLoadingFinancialRevenueByService &&
          hasServiceRevenueRankingRows && (
            <FinancialRevenueRankingTable
              rankingNameColumnLabel="Serviço"
              revenueRankingRows={serviceRevenueRankingRows}
            />
          )}
      </Card.Body>
    </Card.Root>
  )
}

export default FinancialRevenueByServiceRanking
