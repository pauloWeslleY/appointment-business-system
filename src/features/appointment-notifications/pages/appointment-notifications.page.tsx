import { Grid } from '@chakra-ui/react'

import AppointmentNotificationDetailsDialog from '../components/appointment-notification-details-dialog'
import AppointmentNotificationDetailsPanel from '../components/appointment-notification-details-panel'
import AppointmentNotificationsList from '../components/appointment-notifications-list'
import { useAppointmentNotificationsPage } from '../hooks/use-appointment-notifications-page'

interface AppointmentNotificationsPageProps {
  establishmentId: string
  establishmentSlug?: string
}

const AppointmentNotificationsPage = ({
  establishmentId,
  establishmentSlug,
}: AppointmentNotificationsPageProps) => {
  const {
    isDesktopNotificationsLayout,
    isAppointmentNotificationDialogOpen,
    changeAppointmentNotificationDialogOpen,
  } = useAppointmentNotificationsPage()

  return (
    <Grid
      templateColumns={{ base: '1fr', lg: 'minmax(320px, 380px) 1fr' }}
      gap="6"
      alignItems="start"
    >
      <AppointmentNotificationsList
        establishmentId={establishmentId}
        isSwipeToReadEnabled={!isDesktopNotificationsLayout}
      />

      {isDesktopNotificationsLayout ? (
        <AppointmentNotificationDetailsPanel
          establishmentId={establishmentId}
          establishmentSlug={establishmentSlug}
        />
      ) : (
        <AppointmentNotificationDetailsDialog
          open={isAppointmentNotificationDialogOpen}
          establishmentId={establishmentId}
          establishmentSlug={establishmentSlug}
          onOpenChange={changeAppointmentNotificationDialogOpen}
        />
      )}
    </Grid>
  )
}

export default AppointmentNotificationsPage
