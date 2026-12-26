import { Box, Card } from '@chakra-ui/react'
import { createFileRoute } from '@tanstack/react-router'
import { BookUser } from 'lucide-react'

import Header from '@/components/layout/header'
import SearchPage from '@/components/search-page'
import ProfessionalAppointmentCustomerTag from '@/features/professionals/components/professional-appointment-customer-tag'
import ProfessionalAppointmentStatusFilter from '@/features/professionals/components/professional-appointment-status-filter'
import ProfessionalAppointmentViewTabs from '@/features/professionals/components/professional-appointment-view-tabs'
import ProfessionalCustomerRelationshipTabs from '@/features/professionals/components/professional-customer-relationship-tabs'
import ProfessionalCustomerSortFilter from '@/features/professionals/components/professional-customer-sort-filter'
import ProfessionalPortfolioFilters from '@/features/professionals/components/professional-portfolio-filters'
import ProfessionalPortfolioMetrics from '@/features/professionals/components/professional-portfolio-metrics'
import ProfessionalPortfolioPeriodFilter from '@/features/professionals/components/professional-portfolio-period-filter'
import ProfessionalPortfolioProfile from '@/features/professionals/components/professional-portfolio-profile'
import ProfessionalPortfolioServiceFilter from '@/features/professionals/components/professional-portfolio-service-filter'
import ProfessionalPortfolioTabs from '@/features/professionals/components/professional-portfolio-tabs'
import { useProfessionalPortfolioPage } from '@/features/professionals/hooks/use-professional-portfolio-page'
import ProfessionalAppointmentsPage from '@/features/professionals/pages/professional-appointments.page'
import ProfessionalCustomersPage from '@/features/professionals/pages/professional-customers.page'
import { ProfessionalPortfolioRouteSearchSchema } from '@/features/professionals/schemas/professional-portfolio-route-search.schema'
import { PERMISSION_ACTIONS, RESOURCES } from '@/shared/constants/permission'
import { validateRoutePermission } from '@/shared/validations/validate-route-permission'
import { cardSectionCss } from '@/theme/styles/global-styles'

export const Route = createFileRoute(
  '/_app/_authenticated/dashboard/$slug/professionals/_pages/$professionalId/',
)({
  beforeLoad: ({ context }) => {
    validateRoutePermission(context.member.memberContext, {
      resource: RESOURCES.PROFESSIONAL,
      action: PERMISSION_ACTIONS.READ,
    })
    validateRoutePermission(context.member.memberContext, {
      resource: RESOURCES.APPOINTMENT,
      action: PERMISSION_ACTIONS.READ,
    })
  },
  validateSearch: ProfessionalPortfolioRouteSearchSchema,
  component: ProfessionalPortfolioPage,
  head: () => ({
    meta: [
      {
        title: 'Carteira do profissional | Agendros',
      },
    ],
  }),
})

function ProfessionalPortfolioPage() {
  const {
    professionalPortfolioScopeKey,
    professionalPortfolioTab,
    isProfessionalCustomersTab,
  } = useProfessionalPortfolioPage()

  return (
    <Box
      key={professionalPortfolioScopeKey}
      spaceY={{ base: '4', lg: '6' }}
      pb="4"
    >
      <Header.Root align="center">
        <Header.Button />
        <Header.Icon icon={BookUser} />
        <Header.Title>Carteira do profissional</Header.Title>
      </Header.Root>

      <Card.Root variant="outline" css={cardSectionCss}>
        <Card.Body gap="5">
          <ProfessionalPortfolioProfile />
          <ProfessionalPortfolioMetrics />
        </Card.Body>
      </Card.Root>

      <Card.Root variant="outline" css={cardSectionCss}>
        <Card.Body gap="4">
          <ProfessionalPortfolioTabs />

          {isProfessionalCustomersTab ? (
            <ProfessionalPortfolioFilters
              key={professionalPortfolioTab}
              leadingControls={<ProfessionalCustomerRelationshipTabs />}
              trailingControls={
                <SearchPage resetPagination w={{ xl: '2xs' }} />
              }
            >
              <ProfessionalCustomerSortFilter />
              <ProfessionalPortfolioServiceFilter />
              <ProfessionalPortfolioPeriodFilter />
            </ProfessionalPortfolioFilters>
          ) : (
            <ProfessionalPortfolioFilters
              key={professionalPortfolioTab}
              leadingControls={
                <>
                  <ProfessionalAppointmentViewTabs />
                  <ProfessionalAppointmentCustomerTag />
                </>
              }
            >
              <ProfessionalAppointmentStatusFilter />
              <ProfessionalPortfolioServiceFilter />
              <ProfessionalPortfolioPeriodFilter />
            </ProfessionalPortfolioFilters>
          )}

          {isProfessionalCustomersTab ? (
            <ProfessionalCustomersPage />
          ) : (
            <ProfessionalAppointmentsPage />
          )}
        </Card.Body>
      </Card.Root>
    </Box>
  )
}
