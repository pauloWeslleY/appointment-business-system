import { Box, Button, Circle, Icon, Stack, Toast } from '@chakra-ui/react'
import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import { useAppointmentNotificationToast } from '../hooks/use-appointment-notification-toast'

interface AppointmentNotificationToastProps {
  toastId?: string
  title?: ReactNode
  description?: ReactNode
  toastMeta?: unknown
}

const AppointmentNotificationToast = ({
  toastId,
  title,
  description,
  toastMeta,
}: AppointmentNotificationToastProps) => {
  const {
    appointmentNotificationToastIcon,
    appointmentNotificationToastColorPalette,
    appointmentNotificationEstablishmentSlug,
    appointmentNotificationAgendaDate,
    dismissAppointmentNotificationToast,
  } = useAppointmentNotificationToast(toastId, toastMeta)

  return (
    <Toast.Root
      width={{ md: 'sm' }}
      rounded="lg"
      overflow="hidden"
      colorPalette={appointmentNotificationToastColorPalette}
    >
      {appointmentNotificationToastIcon && (
        <Circle
          size="9"
          flexShrink="0"
          bg="colorPalette.subtle"
          color="colorPalette.fg"
        >
          <Icon as={appointmentNotificationToastIcon} boxSize="4" />
        </Circle>
      )}

      <Stack gap="1" flex="1" minW="0">
        {title && <Toast.Title>{title}</Toast.Title>}
        {description && <Toast.Description>{description}</Toast.Description>}

        {appointmentNotificationEstablishmentSlug && (
          <Button
            asChild
            size="xs"
            variant="plain"
            colorPalette="teal"
            alignSelf="flex-start"
            px="0"
          >
            <Link
              to="/dashboard/$slug/appointment"
              params={{ slug: appointmentNotificationEstablishmentSlug }}
              search={{
                from: appointmentNotificationAgendaDate,
                to: appointmentNotificationAgendaDate,
              }}
              onClick={dismissAppointmentNotificationToast}
            >
              Ver na agenda
            </Link>
          </Button>
        )}
      </Stack>

      <Toast.CloseTrigger />

      <Box
        position="absolute"
        insetX="0"
        bottom="0"
        h="1"
        bg="colorPalette.solid"
        transformOrigin="left"
        animation="toast-progress var(--duration) linear forwards"
        css={{ '[data-paused] &': { animationPlayState: 'paused' } }}
      />
    </Toast.Root>
  )
}

export default AppointmentNotificationToast
