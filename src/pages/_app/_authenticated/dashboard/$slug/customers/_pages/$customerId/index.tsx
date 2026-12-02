import { Box, Card, Flex } from '@chakra-ui/react'
import { createFileRoute } from '@tanstack/react-router'
import { UserRound } from 'lucide-react'

import Header from '@/components/layout/header'
import CustomerAppointmentPeriodFilter from '@/features/customers/components/customer-appointment-period-filter'
import CustomerAppointmentProfessionalFilter from '@/features/customers/components/customer-appointment-professional-filter'
import CustomerAppointmentSummaryStats from '@/features/customers/components/customer-appointment-summary-stats'
import CustomerAppointmentViewTabs from '@/features/customers/components/customer-appointment-view-tabs'
import CustomerDetailsProfile from '@/features/customers/components/customer-details-profile'
import CustomerDetailsTabs from '@/features/customers/components/customer-details-tabs'
import CustomerNextAppointmentCard from '@/features/customers/components/customer-next-appointment-card'
import { useCustomerDetailsPage } from '@/features/customers/hooks/use-customer-details-page'
import CustomerAppointmentHistoryPage from '@/features/customers/pages/customer-appointment-history.page'
import CustomerNotesPage from '@/features/customers/pages/customer-notes.page'
import CustomerPersonalDataPage from '@/features/customers/pages/customer-personal-data.page'
import { CustomerDetailsRouteSearchSchema } from '@/features/customers/schemas/customer-details-route-search.schema'
import { PERMISSION_ACTIONS, RESOURCES } from '@/shared/constants/permission'
import { validateRoutePermission } from '@/shared/validations/validate-route-permission'
import { cardSectionCss } from '@/theme/styles/global-styles'

export const Route = createFileRoute(
  '/_app/_authenticated/dashboard/$slug/customers/_pages/$customerId/',
)({
  beforeLoad: ({ context }) => {
    validateRoutePermission(context.member.memberContext, {
      resource: RESOURCES.CUSTOMER,
      action: PERMISSION_ACTIONS.READ,
    })
    validateRoutePermission(context.member.memberContext, {
      resource: RESOURCES.APPOINTMENT,
      action: PERMISSION_ACTIONS.READ,
    })
  },
  validateSearch: CustomerDetailsRouteSearchSchema,
  component: CustomerDetailsPage,
  head: () => ({
    meta: [
      {
        title: 'Detalhes do cliente | Agendros',
      },
    ],
  }),
})

function CustomerDetailsPage() {
  const {
    customerDetailsScopeKey,
    isCustomerAppointmentsTab,
    isCustomerPersonalDataTab,
    isCustomerNotesTab,
  } = useCustomerDetailsPage()

  return (
    <Box key={customerDetailsScopeKey} spaceY={{ base: '4', lg: '6' }} pb="4">
      <Header.Root align="center">
        <Header.Button />
        <Header.Icon icon={UserRound} />
        <Header.Title>Detalhes do cliente</Header.Title>
      </Header.Root>

      <Card.Root variant="outline" css={cardSectionCss}>
        <Card.Body gap="5">
          <CustomerDetailsProfile />
          <CustomerAppointmentSummaryStats />
        </Card.Body>
      </Card.Root>

      <Box spaceY="4">
        <CustomerDetailsTabs />

        {isCustomerAppointmentsTab && (
          <Flex justify="space-between" align="center" gap="2" flexWrap="wrap">
            <CustomerAppointmentViewTabs />

            <Flex align="center" gap="2" flexWrap="wrap">
              <CustomerAppointmentProfessionalFilter />
              <CustomerAppointmentPeriodFilter />
            </Flex>
          </Flex>
        )}

        <Card.Root variant="outline" css={cardSectionCss}>
          <Card.Body gap="6">
            {isCustomerAppointmentsTab && (
              <>
                <CustomerNextAppointmentCard />
                <CustomerAppointmentHistoryPage />
              </>
            )}

            {isCustomerPersonalDataTab && <CustomerPersonalDataPage />}

            {isCustomerNotesTab && <CustomerNotesPage />}
          </Card.Body>
        </Card.Root>
      </Box>
    </Box>
  )
}
