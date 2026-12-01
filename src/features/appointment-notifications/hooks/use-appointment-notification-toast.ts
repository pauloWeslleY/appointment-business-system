import { appointmentNotificationToaster } from '../helpers/appointment-notification-toaster'
import { AppointmentNotificationToastMetaSchema } from '../schemas/appointment-notification-toast-meta.schema'
import {
  appointmentNotificationTypeColorPalette,
  appointmentNotificationTypeIcon,
} from '../types/appointment-notification-type.type'

export function useAppointmentNotificationToast(
  toastId: string | undefined,
  toastMeta: unknown,
) {
  const validatedToastMeta =
    AppointmentNotificationToastMetaSchema.safeParse(toastMeta)
  const appointmentNotificationToastMeta = validatedToastMeta.success
    ? validatedToastMeta.data
    : null
  const appointmentNotificationToastIcon = appointmentNotificationToastMeta
    ? appointmentNotificationTypeIcon[
        appointmentNotificationToastMeta.appointmentNotificationType
      ]
    : null
  const appointmentNotificationToastColorPalette =
    appointmentNotificationToastMeta
      ? appointmentNotificationTypeColorPalette[
          appointmentNotificationToastMeta.appointmentNotificationType
        ]
      : undefined
  const appointmentNotificationEstablishmentSlug =
    appointmentNotificationToastMeta?.establishmentSlug
  const appointmentNotificationAgendaDate =
    appointmentNotificationToastMeta?.appointmentAgendaDate

  const dismissAppointmentNotificationToast = () => {
    appointmentNotificationToaster.dismiss(toastId)
  }

  return {
    appointmentNotificationToastIcon,
    appointmentNotificationToastColorPalette,
    appointmentNotificationEstablishmentSlug,
    appointmentNotificationAgendaDate,
    dismissAppointmentNotificationToast,
  }
}
