import {
  Alert,
  Box,
  Button,
  Card,
  Flex,
  For,
  HStack,
  Skeleton,
  Stack,
} from '@chakra-ui/react'
import { createFileRoute } from '@tanstack/react-router'
import { CalendarIcon } from 'lucide-react'

import Header from '@/components/layout/header'
import ViewModeToggle from '@/components/layout/view-mode-toggle/view-mode-toggle'
import Loader from '@/components/loader'
import SearchPage from '@/components/search-page'
import AppointmentPeriodFilter from '@/features/appointment/components/appointment-period-filter'
import AppointmentStatusTabs from '@/features/appointment/components/appointment-status-tabs'
import FilterAppointmentsService from '@/features/appointment/components/filter-appointments-service'
import PendingAppointmentsAlert from '@/features/appointment/components/pending-appointments-alert'
import RenderViewAppointment from '@/features/appointment/components/render-view-appointment'
import SidebarCreateAppointment from '@/features/appointment/components/sidebar-create-appointment'
import { APPOINTMENT_VIEW_MODE_OPTIONS } from '@/features/appointment/constants/appointment-view-mode-options'
import { useAppointmentPage } from '@/features/appointment/hooks/use-appointment-page'
import { useAppointmentViewMode } from '@/features/appointment/hooks/use-appointment-view-mode'
import { AppointmentRouteSearchSchema } from '@/features/appointment/schemas/appointment-route-search.schema'
import { validationAppointmentRouteHome } from '@/features/appointment/validations/validation-appointment.routes'
import { PERMISSION_ACTIONS, RESOURCES } from '@/shared/constants/permission'
import { usePermissions } from '@/shared/hooks/use-permissions'
import { validateRoutePermission } from '@/shared/validations/validate-route-permission'
import { cardSectionCss, skeletonCss } from '@/theme/styles/global-styles'

export const Route = createFileRoute(
  '/_app/_authenticated/dashboard/$slug/appointment/',
)({
  beforeLoad: ({ context, search, params }) => {
    validateRoutePermission(context.member.memberContext, {
      resource: RESOURCES.APPOINTMENT,
      action: PERMISSION_ACTIONS.READ,
    })
    validationAppointmentRouteHome(search, params.slug)
  },
  validateSearch: AppointmentRouteSearchSchema,
  component: AppointmentPage,
  head: () => ({
    meta: [
      {
        title: 'Agendamentos | Agendros',
      },
    ],
  }),
})

function AppointmentPage() {
  const appointmentSearch = Route.useSearch()
  const { appointments: appointmentPermissions } = usePermissions([
    RESOURCES.APPOINTMENT,
  ])
  const {
    appointments,
    totalAppointments,
    appointmentsSummaryStatus,
    appointmentsError,
    isLoadingAppointments,
    appointmentsScopeKey,
    pendingAppointmentsCount,
    hasPendingAppointments,
    retryAppointments,
  } = useAppointmentPage()

  const {
    appointmentViewMode,
    isPendingAppointmentViewMode,
    changeAppointmentViewMode,
  } = useAppointmentViewMode()

  return (
    <Box
      key={appointmentsScopeKey}
      minW="0"
      spaceY={{ base: '4', lg: '6' }}
      pb="4"
    >
      <Header.Root
        direction={{ base: 'column', sm: 'row' }}
        justify="space-between"
        align={{ base: 'stretch', sm: 'center' }}
        gap="3"
      >
        <HStack align="center" minW="0">
          <Header.Icon icon={CalendarIcon} />
          <Header.Title>Agendamentos</Header.Title>
        </HStack>

        {appointmentPermissions.canCreate && <SidebarCreateAppointment />}
      </Header.Root>

      <Box spaceY="4">
        <Card.Root variant="outline" css={cardSectionCss}>
          <Stack gap="4">
            <Flex
              direction="row"
              minW="0"
              align="flex-start"
              gap={{ base: '2', xl: '4' }}
            >
              <SearchPage resetPagination flex="1" maxW={{ xl: '450px' }} />
              <FilterAppointmentsService flex="1" maxW={{ xl: '250px' }} />
            </Flex>

            <AppointmentPeriodFilter
              from={appointmentSearch.from}
              to={appointmentSearch.to}
            />
          </Stack>
        </Card.Root>

        <Flex
          direction={{ base: 'column', xl: 'row' }}
          gap={{ base: '2', xl: '4' }}
          align={{ base: 'stretch', sm: 'flex-start', xl: 'center' }}
          justify="space-between"
        >
          {appointmentsSummaryStatus ? (
            <AppointmentStatusTabs
              appointmentsSummary={appointmentsSummaryStatus}
            />
          ) : (
            <Skeleton h="6" w="32" {...skeletonCss} />
          )}

          <ViewModeToggle
            options={APPOINTMENT_VIEW_MODE_OPTIONS}
            value={appointmentViewMode}
            onValueChange={changeAppointmentViewMode}
          />
        </Flex>

        {appointmentsError && (
          <Alert.Root status="error" rounded="lg" flexWrap="wrap">
            <Alert.Indicator />
            <Alert.Title flex="1" overflowWrap="anywhere">
              {appointmentsError.message}
            </Alert.Title>
            <Button
              rounded="lg"
              onClick={retryAppointments}
              size="sm"
              w={{ base: 'full', sm: 'auto' }}
            >
              Tentar novamente
            </Button>
          </Alert.Root>
        )}

        {isLoadingAppointments && (
          <Stack gap="2" w="full">
            <For each={[1, 2, 3]}>
              {(item) => <Skeleton key={item} h="60px" {...skeletonCss} />}
            </For>
          </Stack>
        )}

        {!isLoadingAppointments && !appointmentsError && (
          <Box spaceY="4">
            {hasPendingAppointments && (
              <PendingAppointmentsAlert
                pendingAppointmentsCount={pendingAppointmentsCount}
              />
            )}

            {isPendingAppointmentViewMode ? (
              <Loader
                message="Carregando visualização..."
                h={{ base: '20', lg: '32' }}
              />
            ) : (
              <RenderViewAppointment
                appointmentViewMode={appointmentViewMode}
                appointments={appointments}
                totalAppointments={totalAppointments}
              />
            )}
          </Box>
        )}
      </Box>
    </Box>
  )
}
