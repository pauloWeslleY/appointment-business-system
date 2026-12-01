import { Box, EmptyState, HStack, VStack } from '@chakra-ui/react'
import { createFileRoute } from '@tanstack/react-router'
import { BellIcon, StoreIcon } from 'lucide-react'

import Header from '@/components/layout/header'
import SelectAppointmentNotificationsEstablishment from '@/features/appointment-notifications/components/select-appointment-notifications-establishment'
import { useAdminAppointmentNotificationsEstablishment } from '@/features/appointment-notifications/hooks/use-admin-appointment-notifications-establishment'
import AppointmentNotificationsPage from '@/features/appointment-notifications/pages/appointment-notifications.page'
import { AdminAppointmentNotificationsRouteSearchSchema } from '@/features/appointment-notifications/schemas/appointment-notifications-route-search.schema'
import { PERMISSION_ACTIONS, RESOURCES } from '@/shared/constants/permission'
import { validateRoutePermission } from '@/shared/validations/validate-route-permission'

export const Route = createFileRoute(
  '/_app/_authenticated/_admin/notifications/',
)({
  beforeLoad: ({ context }) =>
    validateRoutePermission(context.memberContext, {
      resource: RESOURCES.APPOINTMENT,
      action: PERMISSION_ACTIONS.READ,
    }),
  validateSearch: AdminAppointmentNotificationsRouteSearchSchema,
  component: AdminNotificationsPage,
  head: () => ({
    meta: [
      {
        title: 'Notificações | Agendros',
      },
    ],
  }),
})

function AdminNotificationsPage() {
  const {
    selectedNotificationsEstablishmentId,
    selectedNotificationsEstablishmentSlug,
  } = useAdminAppointmentNotificationsEstablishment()

  return (
    <Box spaceY={{ base: '4', lg: '6' }} pb="4">
      <Header.Root
        justify="space-between"
        flexDir={{ base: 'column', md: 'row' }}
        gap="3"
      >
        <HStack align="center">
          <Header.Icon icon={BellIcon} />
          <Header.Title>Notificações</Header.Title>
        </HStack>

        <SelectAppointmentNotificationsEstablishment />
      </Header.Root>

      {selectedNotificationsEstablishmentId ? (
        <AppointmentNotificationsPage
          key={selectedNotificationsEstablishmentId}
          establishmentId={selectedNotificationsEstablishmentId}
          establishmentSlug={selectedNotificationsEstablishmentSlug}
        />
      ) : (
        <EmptyState.Root>
          <EmptyState.Content>
            <EmptyState.Indicator>
              <StoreIcon />
            </EmptyState.Indicator>
            <VStack textAlign="center">
              <EmptyState.Title>Selecione um estabelecimento</EmptyState.Title>
              <EmptyState.Description>
                Escolha o estabelecimento para ver as notificações de
                agendamento.
              </EmptyState.Description>
            </VStack>
          </EmptyState.Content>
        </EmptyState.Root>
      )}
    </Box>
  )
}
