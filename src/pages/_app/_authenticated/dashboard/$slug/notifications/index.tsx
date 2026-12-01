import { Box } from '@chakra-ui/react'
import { createFileRoute, getRouteApi } from '@tanstack/react-router'
import { BellIcon } from 'lucide-react'

import Header from '@/components/layout/header'
import AppointmentNotificationsPage from '@/features/appointment-notifications/pages/appointment-notifications.page'
import { AppointmentNotificationsRouteSearchSchema } from '@/features/appointment-notifications/schemas/appointment-notifications-route-search.schema'
import { PERMISSION_ACTIONS, RESOURCES } from '@/shared/constants/permission'
import { validateRoutePermission } from '@/shared/validations/validate-route-permission'

const dashboardSlugRoute = getRouteApi('/_app/_authenticated/dashboard/$slug')

export const Route = createFileRoute(
  '/_app/_authenticated/dashboard/$slug/notifications/',
)({
  beforeLoad: ({ context }) =>
    validateRoutePermission(context.member.memberContext, {
      resource: RESOURCES.APPOINTMENT,
      action: PERMISSION_ACTIONS.READ,
    }),
  validateSearch: AppointmentNotificationsRouteSearchSchema,
  component: EstablishmentNotificationsPage,
  head: () => ({
    meta: [
      {
        title: 'Notificações | Agendros',
      },
    ],
  }),
})

function EstablishmentNotificationsPage() {
  const { establishment } = dashboardSlugRoute.useLoaderData()

  return (
    <Box spaceY={{ base: '4', lg: '6' }} pb="4">
      <Header.Root>
        <Header.Icon icon={BellIcon} />
        <Header.Title>Notificações</Header.Title>
      </Header.Root>

      <AppointmentNotificationsPage
        key={establishment.id}
        establishmentId={establishment.id}
        establishmentSlug={establishment.slug}
      />
    </Box>
  )
}
