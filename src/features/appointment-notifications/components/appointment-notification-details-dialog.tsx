import { CloseButton, Dialog, Portal } from '@chakra-ui/react'

import { contentCss } from '@/theme/styles/global-styles'

import AppointmentNotificationDetailsContent from './appointment-notification-details-content'

interface AppointmentNotificationDetailsDialogProps {
  open: boolean
  establishmentId: string
  establishmentSlug?: string
  onOpenChange: (isDialogOpen: boolean) => void
}

const AppointmentNotificationDetailsDialog = ({
  open,
  establishmentId,
  establishmentSlug,
  onOpenChange,
}: AppointmentNotificationDetailsDialogProps) => {
  return (
    <Dialog.Root
      open={open}
      size="full"
      onOpenChange={(dialogOpenChange) => onOpenChange(dialogOpenChange.open)}
    >
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content css={contentCss}>
            <Dialog.Header>
              <Dialog.Title textAlign="center" w="full">
                Notificação
              </Dialog.Title>
            </Dialog.Header>
            <Dialog.Body pb="6">
              <AppointmentNotificationDetailsContent
                establishmentId={establishmentId}
                establishmentSlug={establishmentSlug}
              />
            </Dialog.Body>
            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" aria-label="Fechar notificação" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  )
}

export default AppointmentNotificationDetailsDialog
