import { Alert, Box, Button, Flex, HStack, Stack } from '@chakra-ui/react'
import { createFileRoute } from '@tanstack/react-router'
import { WalletIcon } from 'lucide-react'

import Header from '@/components/layout/header'
import FinancialOverviewStats from '@/features/financial/components/financial-overview-stats'
import FinancialPeriodFilter from '@/features/financial/components/financial-period-filter'
import FinancialProfessionalsFilter from '@/features/financial/components/financial-professionals-filter'
import FinancialServicesFilter from '@/features/financial/components/financial-services-filter'
import { useFinancialPage } from '@/features/financial/hooks/use-financial-page'
import FinancialRevenueEvolutionPage from '@/features/financial/pages/financial-revenue-evolution.page'
import FinancialRevenueRankingsPage from '@/features/financial/pages/financial-revenue-rankings.page'
import { FinancialRouteSearchSchema } from '@/features/financial/schemas/financial-route-search.schema'
import { PERMISSION_ACTIONS, RESOURCES } from '@/shared/constants/permission'
import { validateRoutePermission } from '@/shared/validations/validate-route-permission'

export const Route = createFileRoute(
  '/_app/_authenticated/dashboard/$slug/financial/',
)({
  beforeLoad: ({ context }) =>
    validateRoutePermission(context.member.memberContext, {
      resource: RESOURCES.DASHBOARD_REVENUE,
      action: PERMISSION_ACTIONS.READ,
    }),
  validateSearch: FinancialRouteSearchSchema,
  component: FinancialPage,
  head: () => ({
    meta: [
      {
        title: 'Financeiro | Agendros',
      },
    ],
  }),
})

function FinancialPage() {
  const {
    financialScopeKey,
    hasActiveFinancialFilters,
    clearFinancialFilters,
  } = useFinancialPage()

  return (
    <Box key={financialScopeKey} spaceY={{ base: '4', lg: '6' }} pb="4">
      <Header.Root justify="space-between" align="center">
        <Stack gap="1">
          <HStack align="center">
            <Header.Icon icon={WalletIcon} />
            <Header.Title>Financeiro</Header.Title>
          </HStack>
          <Header.SubTitle>
            Faturamento do estabelecimento pelo valor dos serviços agendados
          </Header.SubTitle>
        </Stack>
      </Header.Root>

      <Stack gap="4">
        <Flex align="center" gap="2" flexWrap="wrap">
          <FinancialPeriodFilter />
          <FinancialServicesFilter />
          <FinancialProfessionalsFilter />

          {hasActiveFinancialFilters && (
            <Button
              size="sm"
              variant="ghost"
              rounded="lg"
              colorPalette="primary"
              onClick={clearFinancialFilters}
            >
              Limpar filtros
            </Button>
          )}
        </Flex>

        <Alert.Root status="info" variant="subtle" rounded="lg">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Valores estimados pelos agendamentos</Alert.Title>
            <Alert.Description>
              Os valores usam o preço do serviço registrado no agendamento e não
              representam pagamentos recebidos.
            </Alert.Description>
          </Alert.Content>
        </Alert.Root>

        <FinancialOverviewStats />
        <FinancialRevenueEvolutionPage />
        <FinancialRevenueRankingsPage />
      </Stack>
    </Box>
  )
}
