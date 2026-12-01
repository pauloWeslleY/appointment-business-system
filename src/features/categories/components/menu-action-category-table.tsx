import { Icon, IconButton, Menu, Portal } from '@chakra-ui/react'
import { EllipsisVertical } from 'lucide-react'

import { colorDefaultTheme } from '@/shared/constants/color-default-theme'
import { contentCss, menuItemCss } from '@/theme/styles/global-styles'

import { useCategoryActions } from '../hooks/use-category-actions'
import type { CategoryListItemApiResponse } from '../types/category-api.type'
import DialogDeactivateCategory from './dialog-deactivate-category'
import DialogUpdateCategory from './dialog-update-category'

interface MenuActionCategoryTableProps {
  category: CategoryListItemApiResponse
}

const MenuActionCategoryTable = ({
  category,
}: MenuActionCategoryTableProps) => {
  const {
    isCategoryActive,
    isOpenDialogUpdateCategory,
    isOpenDialogDeactivateCategory,
    isPendingChangeCategoryStatus,
    setIsOpenDialogUpdateCategory,
    setIsOpenDialogDeactivateCategory,
    openDialogUpdateCategory,
    openDialogDeactivateCategory,
    activateCategory,
    manageCategoryServices,
  } = useCategoryActions(category)

  return (
    <>
      <Menu.Root>
        <Menu.Trigger asChild>
          <IconButton
            size="xs"
            variant="ghost"
            aria-label={`Ações da categoria ${category.name}`}
            rounded="full"
            colorPalette={colorDefaultTheme}
          >
            <Icon
              as={EllipsisVertical}
              boxSize="4"
              color={{ base: 'gray.700', _dark: 'gray.200' }}
            />
          </IconButton>
        </Menu.Trigger>
        <Portal>
          <Menu.Positioner>
            <Menu.Content css={contentCss}>
              <Menu.Item
                value="edit"
                onClick={openDialogUpdateCategory}
                {...menuItemCss}
              >
                Editar categoria
              </Menu.Item>
              <Menu.Item
                value="services"
                onClick={manageCategoryServices}
                {...menuItemCss}
              >
                Gerenciar serviços
              </Menu.Item>
              {isCategoryActive && (
                <Menu.Item
                  value="deactivate"
                  color="fg.error"
                  onClick={openDialogDeactivateCategory}
                  {...menuItemCss}
                >
                  Desativar categoria
                </Menu.Item>
              )}
              {!isCategoryActive && (
                <Menu.Item
                  value="activate"
                  disabled={isPendingChangeCategoryStatus}
                  onClick={activateCategory}
                  {...menuItemCss}
                >
                  Ativar categoria
                </Menu.Item>
              )}
            </Menu.Content>
          </Menu.Positioner>
        </Portal>
      </Menu.Root>

      <DialogUpdateCategory
        category={category}
        open={isOpenDialogUpdateCategory}
        onOpenChange={setIsOpenDialogUpdateCategory}
      />

      <DialogDeactivateCategory
        category={category}
        open={isOpenDialogDeactivateCategory}
        onOpenChange={setIsOpenDialogDeactivateCategory}
      />
    </>
  )
}

export default MenuActionCategoryTable
