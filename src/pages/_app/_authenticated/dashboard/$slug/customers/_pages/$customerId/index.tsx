import { Badge, Box, Card, DataList, Flex, For } from '@chakra-ui/react'
import { createFileRoute } from '@tanstack/react-router'
import { UserRound } from 'lucide-react'

import FilterDatePicker from '@/components/layout/filter-date-picker/filter-date-picker'
import Header from '@/components/layout/header'
import CustomerAppointmentProfessionalFilter from '@/features/customers/components/customer-appointment-professional-filter'
import CustomerAppointmentSummaryStats from '@/features/customers/components/customer-appointment-summary-stats'
import CustomerAppointmentViewTabs from '@/features/customers/components/customer-appointment-view-tabs'
import CustomerDetailsProfile from '@/features/customers/components/customer-details-profile'
import CustomerDetailsTabs from '@/features/customers/components/customer-details-tabs'
import CustomerNextAppointmentCard from '@/features/customers/components/customer-next-appointment-card'
import { useCustomerDetailsProfile } from '@/features/customers/hooks/use-customer-details-profile'
import { useCustomerDetailsScope } from '@/features/customers/hooks/use-customer-details-scope'
import { useCustomerDetailsTab } from '@/features/customers/hooks/use-customer-details-tab'
import CustomerAppointmentHistoryPage from '@/features/customers/pages/customer-appointment-history.page'
import CustomerNotesPage from '@/features/customers/pages/customer-notes.page'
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
  const { customerPersonalDataItems, customerStatus } =
    useCustomerDetailsProfile()
  const { customerDetailsScopeKey } = useCustomerDetailsScope()
  const {
    isCustomerAppointmentsTab,
    isCustomerPersonalDataTab,
    isCustomerNotesTab,
  } = useCustomerDetailsTab()
  const {
    from: customerAppointmentPeriodFrom,
    to: customerAppointmentPeriodTo,
  } = Route.useSearch()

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
              <FilterDatePicker
                from={customerAppointmentPeriodFrom}
                to={customerAppointmentPeriodTo}
              />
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

            {isCustomerPersonalDataTab && (
              <DataList.Root orientation="horizontal" gap="3" minW="0">
                <For each={customerPersonalDataItems}>
                  {(customerPersonalDataItem) => (
                    <DataList.Item key={customerPersonalDataItem.label}>
                      <DataList.ItemLabel>
                        {customerPersonalDataItem.label}
                      </DataList.ItemLabel>
                      <DataList.ItemValue>
                        {customerPersonalDataItem.label === 'Situação' ? (
                          <Badge
                            size="sm"
                            rounded="md"
                            variant="surface"
                            colorPalette={customerStatus ? 'green' : 'red'}
                          >
                            {customerPersonalDataItem.value}
                          </Badge>
                        ) : (
                          customerPersonalDataItem.value
                        )}
                      </DataList.ItemValue>
                    </DataList.Item>
                  )}
                </For>
              </DataList.Root>
            )}

            {isCustomerNotesTab && <CustomerNotesPage />}
          </Card.Body>
        </Card.Root>
      </Box>
    </Box>
  )
}
