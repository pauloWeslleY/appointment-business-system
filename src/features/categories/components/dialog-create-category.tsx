import {
  Button,
  CloseButton,
  Dialog,
  Fieldset,
  Icon,
  Portal,
  Text,
} from '@chakra-ui/react'
import { Plus } from 'lucide-react'

import { contentCss } from '@/theme/styles/global-styles'

import { useFormCreateCategory } from '../hooks/use-form-create-category'
import CategoryFormFields from './category-form-fields'

interface DialogCreateCategoryProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const DialogCreateCategory = ({
  open,
  onOpenChange,
}: DialogCreateCategoryProps) => {
  const {
    control,
    register,
    errors,
    handleSubmit,
    isPendingCreateCategory,
    onSubmitCreateCategory,
    changeDialogCreateCategoryOpen,
  } = useFormCreateCategory(onOpenChange)

  return (
    <Dialog.Root
      size={{
        smDown: 'full',
        smToLg: 'sm',
        lg: 'md',
      }}
      motionPreset="slide-in-bottom"
      placement="center"
      open={open}
      onOpenChange={({ open: isDialogOpen }) =>
        changeDialogCreateCategoryOpen(isDialogOpen)
      }
    >
      <Portal>
        <Dialog.Backdrop backdropFilter="blur(4px)" bg="blackAlpha.300" />
        <Dialog.Positioner>
          <Dialog.Content css={contentCss}>
            <Dialog.Header flexDirection="column" alignItems="start" gap="1">
              <Dialog.Title>Nova categoria</Dialog.Title>
              <Text
                fontSize="sm"
                color={{
                  _light: 'gray.600',
                  _dark: 'gray.400',
                }}
              >
                Agrupe serviços semelhantes para organizar o catálogo.
              </Text>
            </Dialog.Header>

            <Dialog.Body>
              <Fieldset.Root disabled={isPendingCreateCategory}>
                <CategoryFormFields
                  control={control}
                  register={register}
                  errors={errors}
                />
              </Fieldset.Root>
            </Dialog.Body>

            <Dialog.Footer flexWrap="wrap" gap="2">
              <Dialog.ActionTrigger asChild>
                <Button
                  colorPalette="red"
                  size="sm"
                  variant="ghost"
                  rounded="lg"
                  disabled={isPendingCreateCategory}
                >
                  Cancelar
                </Button>
              </Dialog.ActionTrigger>
              <Button
                size="sm"
                rounded="lg"
                colorPalette="brand"
                loading={isPendingCreateCategory}
                disabled={isPendingCreateCategory}
                onClick={handleSubmit(onSubmitCreateCategory)}
              >
                <Icon as={Plus} boxSize="4" />
                Criar categoria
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

export default DialogCreateCategory
