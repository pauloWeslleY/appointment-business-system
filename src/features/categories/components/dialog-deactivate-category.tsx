import {
  Alert,
  Button,
  CloseButton,
  Dialog,
  Icon,
  Portal,
  Text,
} from '@chakra-ui/react'
import { PowerOffIcon } from 'lucide-react'

import { contentCss } from '@/theme/styles/global-styles'

import { useChangeCategoryStatus } from '../hooks/use-change-category-status'
import type { CategoryListItemApiResponse } from '../types/category-api.type'
import { formatCategoryServicesCount } from '../utils/format-category-services-summary'

interface DialogDeactivateCategoryProps {
  category: CategoryListItemApiResponse
  open: boolean
  onOpenChange: (open: boolean) => void
}

const DialogDeactivateCategory = ({
  category,
  open,
  onOpenChange,
}: DialogDeactivateCategoryProps) => {
  const { deactivateCategory, isPendingChangeCategoryStatus } =
    useChangeCategoryStatus(category, () => onOpenChange(false))

  return (
    <Dialog.Root
      size={{ lgDown: 'xs', lg: 'sm' }}
      role="alertdialog"
      motionPreset="slide-in-bottom"
      placement="center"
      open={open}
      onOpenChange={({ open: isDialogOpen }) => onOpenChange(isDialogOpen)}
    >
      <Portal>
        <Dialog.Backdrop backdropFilter="blur(4px)" bg="blackAlpha.300" />
        <Dialog.Positioner px={{ smDown: '3' }}>
          <Dialog.Content css={contentCss}>
            <Dialog.Header>
              <Dialog.Title>Desativar categoria?</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body spaceY="3">
              <Text fontSize="sm">
                A categoria <strong>{category.name}</strong> ficará inativa e
                deixará de aparecer no agendamento dos clientes.
              </Text>

              <Alert.Root status="warning" variant="surface" rounded="lg">
                <Alert.Indicator />
                <Alert.Description>
                  Vinculados:{' '}
                  {formatCategoryServicesCount(category.totalServices)}. Eles
                  permanecem nesta categoria e você pode reativá-la a qualquer
                  momento.
                </Alert.Description>
              </Alert.Root>
            </Dialog.Body>

            <Dialog.Footer flexWrap="wrap" gap="2">
              <Dialog.ActionTrigger asChild>
                <Button
                  size="sm"
                  variant="ghost"
                  rounded="lg"
                  disabled={isPendingChangeCategoryStatus}
                >
                  Cancelar
                </Button>
              </Dialog.ActionTrigger>
              <Button
                size="sm"
                rounded="lg"
                colorPalette="red"
                loading={isPendingChangeCategoryStatus}
                disabled={isPendingChangeCategoryStatus}
                onClick={deactivateCategory}
              >
                <Icon as={PowerOffIcon} boxSize="4" />
                Desativar
              </Button>
            </Dialog.Footer>

            <Dialog.CloseTrigger asChild>
              <CloseButton size="xs" rounded="full" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  )
}

export default DialogDeactivateCategory
