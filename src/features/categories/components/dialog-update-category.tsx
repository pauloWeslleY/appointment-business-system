import {
  Button,
  CloseButton,
  Dialog,
  Icon,
  Portal,
  Text,
} from '@chakra-ui/react'
import { PencilIcon } from 'lucide-react'

import { contentCss } from '@/theme/styles/global-styles'

import { useFormUpdateCategory } from '../hooks/use-form-update-category'
import type { CategoryListItemApiResponse } from '../types/category-api.type'
import CategoryFormFields from './category-form-fields'

interface DialogUpdateCategoryProps {
  category: CategoryListItemApiResponse
  open: boolean
  onOpenChange: (open: boolean) => void
}

const DialogUpdateCategory = ({
  category,
  open,
  onOpenChange,
}: DialogUpdateCategoryProps) => {
  const {
    control,
    register,
    errors,
    handleSubmit,
    isPendingUpdateCategory,
    onSubmitUpdateCategory,
    changeDialogUpdateCategoryOpen,
  } = useFormUpdateCategory(category, onOpenChange)

  return (
    <Dialog.Root
      size={{ smDown: 'full', smToLg: 'sm', lg: 'md' }}
      motionPreset="slide-in-bottom"
      placement="center"
      open={open}
      onOpenChange={({ open: isDialogOpen }) =>
        changeDialogUpdateCategoryOpen(isDialogOpen)
      }
    >
      <Portal>
        <Dialog.Backdrop backdropFilter="blur(4px)" bg="blackAlpha.300" />
        <Dialog.Positioner>
          <Dialog.Content css={contentCss}>
            <Dialog.Header flexDirection="column" alignItems="start" gap="1">
              <Dialog.Title>Editar categoria</Dialog.Title>
              <Text
                fontSize="sm"
                color={{ _light: 'gray.600', _dark: 'gray.400' }}
              >
                Atualize o nome e a descrição de {category.name}.
              </Text>
            </Dialog.Header>

            <Dialog.Body>
              <CategoryFormFields
                control={control}
                register={register}
                errors={errors}
              />
            </Dialog.Body>

            <Dialog.Footer flexWrap="wrap" gap="2">
              <Dialog.ActionTrigger asChild>
                <Button
                  colorPalette="red"
                  size="sm"
                  variant="ghost"
                  rounded="lg"
                  disabled={isPendingUpdateCategory}
                >
                  Cancelar
                </Button>
              </Dialog.ActionTrigger>
              <Button
                size="sm"
                rounded="lg"
                colorPalette="brand"
                loading={isPendingUpdateCategory}
                disabled={isPendingUpdateCategory}
                onClick={handleSubmit(onSubmitUpdateCategory)}
              >
                <Icon as={PencilIcon} boxSize="4" />
                Salvar alterações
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

export default DialogUpdateCategory
