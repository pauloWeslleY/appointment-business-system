import { Alert, Card, Skeleton } from '@chakra-ui/react'
import { getRouteApi } from '@tanstack/react-router'
import { DollarSignIcon } from 'lucide-react'

import { cardSectionCss, skeletonCss } from '@/theme/styles/global-styles'

import { useDashboardOverview } from '../hooks/use-dashboard-overview'
import CardHeaderDashboard from './card-header-dashboard'
import RevenueEstablishmentCharts from './revenue-establishment-charts'

interface RevenueEstablishmentDashboardProps {
  from: string
  to: string
}

const dashboardSlugRoute = getRouteApi('/_app/_authenticated/dashboard/$slug')

const RevenueEstablishmentDashboard = (
  props: RevenueEstablishmentDashboardProps,
) => {
  const { establishment } = dashboardSlugRoute.useLoaderData()
  const {
    data: revenueEstablishmentDashboard,
    error: errorRevenueEstablishmentDashboard,
    isLoading: isLoadingRevenueEstablishmentDashboard,
  } = useDashboardOverview(
    {
      establishmentId: establishment.id,
      from: props.from,
      to: props.to,
    },
    ({ revenue }) => {
      if (revenue === null) {
        throw new Error('Você não tem permissão para consultar o faturamento.')
      }

      return revenue
    },
  )

  if (isLoadingRevenueEstablishmentDashboard) {
    return <Skeleton w="full" h="200px" css={skeletonCss} />
  }

  return (
    <>
      {errorRevenueEstablishmentDashboard && (
        <Alert.Root w="full" variant="subtle" status="error" rounded="xl">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Erro ao carregar os dados do dashboard</Alert.Title>
            <Alert.Description>
              {errorRevenueEstablishmentDashboard.message}
            </Alert.Description>
          </Alert.Content>
        </Alert.Root>
      )}

      {!errorRevenueEstablishmentDashboard && (
        <Card.Root variant="outline" css={cardSectionCss} p="0">
          <CardHeaderDashboard icon={DollarSignIcon} title="Faturamentos" />

          <Card.Body>
            <RevenueEstablishmentCharts
              revenue={revenueEstablishmentDashboard ?? []}
            />
          </Card.Body>
        </Card.Root>
      )}
    </>
  )
}

export default RevenueEstablishmentDashboard
