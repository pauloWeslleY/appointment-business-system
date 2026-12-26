import { useMutation } from '@tanstack/react-query'

import { toaster } from '@/components/ui/toaster'

import { appointmentNotificationMutationOptions } from '../queries/appointment-notification.mutation-options'
import type { AppointmentNotificationApiResponse } from '../types/appointment-notification.api.type'
import { useAppointmentNotificationsScope } from './use-appointment-notifications-scope'

export function useReadAppointmentNotification(establishmentId: string) {
  const { organizationId } = useAppointmentNotificationsScope(establishmentId)
  const {
    mutate: readAppointmentNotification,
    isPending: isPendingReadAppointmentNotification,
  } = useMutation(appointmentNotificationMutationOptions.read())

  const markAppointmentNotificationAsRead = (
    appointmentNotification: AppointmentNotificationApiResponse,
  ) => {
    const isAppointmentNotificationRead =
      appointmentNotification.readAt !== null

    if (isAppointmentNotificationRead || !organizationId) {
      return
    }

    readAppointmentNotification(
      {
        organizationId,
        establishmentId,
        notificationId: appointmentNotification.id,
      },
      {
        onError: (readAppointmentNotificationError) => {
          toaster.error({
            title: 'Não foi possível marcar a notificação como lida',
            description: readAppointmentNotificationError.message,
          })
        },
      },
    )
  }

  return {
    isPendingReadAppointmentNotification,
    markAppointmentNotificationAsRead,
  }
}
