import { createToaster } from '@chakra-ui/react'

export const APPOINTMENT_NOTIFICATION_TOAST_DURATION_IN_MS = 6_000

export const appointmentNotificationToaster = createToaster({
  placement: 'bottom-start',
  overlap: true,
  pauseOnPageIdle: true,
  max: 3,
})
