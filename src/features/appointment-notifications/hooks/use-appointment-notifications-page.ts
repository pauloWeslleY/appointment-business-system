import { useBreakpointValue } from '@chakra-ui/react'

import { useAppointmentNotificationsSearch } from './use-appointment-notifications-search'

export function useAppointmentNotificationsPage() {
  const {
    hasSelectedAppointmentNotification,
    clearSelectedAppointmentNotification,
  } = useAppointmentNotificationsSearch()
  const isDesktopNotificationsLayout =
    useBreakpointValue({ base: false, lg: true }) ?? false

  const isAppointmentNotificationDialogOpen =
    !isDesktopNotificationsLayout && hasSelectedAppointmentNotification

  const changeAppointmentNotificationDialogOpen = (isDialogOpen: boolean) => {
    if (isDialogOpen) {
      return
    }

    clearSelectedAppointmentNotification()
  }

  return {
    isDesktopNotificationsLayout,
    isAppointmentNotificationDialogOpen,
    changeAppointmentNotificationDialogOpen,
  }
}
