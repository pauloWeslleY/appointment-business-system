import { useAppSession } from '@/features/authentication/hooks/use-app-session'

import type { AppointmentNotificationsQueryScope } from '../types/appointment-notification.api.type'

export function useAppointmentNotificationsScope(establishmentId: string) {
  const { data: session } = useAppSession()

  const organizationId = session?.session.activeOrganizationId ?? null
  const appointmentNotificationsScope: AppointmentNotificationsQueryScope = {
    userId: session?.user.id,
    organizationId,
    establishmentId,
  }

  return { organizationId, appointmentNotificationsScope }
}
