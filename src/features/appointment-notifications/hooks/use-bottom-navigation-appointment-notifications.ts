import { useLocation, useNavigate } from '@tanstack/react-router'

import { useAppointmentNotificationsUnreadCount } from './use-appointment-notifications-unread-count'
import { useNotificationsEstablishmentId } from './use-notifications-establishment-id'

const APPOINTMENT_NOTIFICATIONS_PATH_SEGMENT = '/notifications'

interface BottomNavigationAppointmentNotificationsEstablishment {
  id: string
  slug: string
}

export function useBottomNavigationAppointmentNotifications(
  currentEstablishment?: BottomNavigationAppointmentNotificationsEstablishment,
) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { notificationsEstablishmentId } = useNotificationsEstablishmentId(
    currentEstablishment?.id,
  )
  const {
    appointmentNotificationsUnreadBadge,
    hasUnreadAppointmentNotifications,
  } = useAppointmentNotificationsUnreadCount(notificationsEstablishmentId)

  const isAppointmentNotificationsActive = pathname.includes(
    APPOINTMENT_NOTIFICATIONS_PATH_SEGMENT,
  )

  const openAppointmentNotifications = () => {
    if (currentEstablishment) {
      void navigate({
        to: '/dashboard/$slug/notifications',
        params: { slug: currentEstablishment.slug },
      })

      return
    }

    void navigate({
      to: '/notifications',
      search: { establishment: notificationsEstablishmentId },
    })
  }

  return {
    appointmentNotificationsUnreadBadge,
    hasUnreadAppointmentNotifications,
    isAppointmentNotificationsActive,
    openAppointmentNotifications,
  }
}
