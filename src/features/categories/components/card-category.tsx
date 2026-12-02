import {
  Box,
  Button,
  Card,
  defineStyle,
  Flex,
  For,
  HStack,
  Icon,
  IconButton,
  Separator,
  SimpleGrid,
  Stack,
  Text,
} from '@chakra-ui/react'
import {
  ArrowRightIcon,
  LayersIcon,
  PencilLineIcon,
  Trash2Icon,
} from 'lucide-react'

import { cardSectionCss } from '@/theme/styles/global-styles'

import { useCategoryActions } from '../hooks/use-category-actions'
import { useCategorySummary } from '../hooks/use-category-summary'
import type { CategoryListItemApiResponse } from '../types/category-api.type'
import DialogDeactivateCategory from './dialog-deactivate-category'
import DialogUpdateCategory from './dialog-update-category'

interface CardCategoryProps {
  category: CategoryListItemApiResponse
}

const cardCategoryActionsCss = defineStyle({
  alignSelf: 'start',
  px: '0',
  fontWeight: 'semibold',
  transition: 'colors',
  color: { _light: 'sea.600', _dark: 'sea.400' },
  _hover: { color: { _light: 'navy.700', _dark: 'navy.300' } },
})

const CardCategory = ({ category }: CardCategoryProps) => {
  const {
    isCategoryActive,
    categoryColorPalette,
    categoryStatusDescription,
    categoryCardStats,
  } = useCategorySummary(category)
  const {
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
      <Card.Root
        variant="outline"
        css={cardSectionCss}
        h="full"
        gap="4"
        p="2"
        bg={{ _light: 'sea.100/30', _dark: 'sea.900/10' }}
      >
        <Stack gap="4" opacity={isCategoryActive ? 1 : 0.55} flex="1">
          <Flex justify="space-between" align="center" gap="3">
            <HStack gap="3" minW="0">
              <Flex
                align="center"
                justify="center"
                boxSize="11"
                flexShrink="0"
                rounded="xl"
                colorPalette={categoryColorPalette}
                bg="colorPalette.subtle"
              >
                <Icon as={LayersIcon} boxSize="5" color="colorPalette.fg" />
              </Flex>

              <Stack gap="0" minW="0">
                <Text fontSize="lg" fontWeight="semibold" lineClamp={1}>
                  {category.name}
                </Text>

                <Text
                  fontSize="sm"
                  fontWeight="medium"
                  lineClamp={1}
                  color={
                    isCategoryActive
                      ? { _light: 'sea.600', _dark: 'sea.400' }
                      : { _light: 'gray.500', _dark: 'gray.400' }
                  }
                >
                  {categoryStatusDescription}
                </Text>
              </Stack>
            </HStack>

            {isCategoryActive && (
              <HStack gap="1" flexShrink="0">
                <IconButton
                  size="sm"
                  variant="ghost"
                  rounded="lg"
                  colorPalette="primary"
                  aria-label={`Editar categoria ${category.name}`}
                  onClick={openDialogUpdateCategory}
                >
                  <Icon as={PencilLineIcon} boxSize="4" />
                </IconButton>

                <IconButton
                  size="sm"
                  variant="ghost"
                  rounded="lg"
                  colorPalette="red"
                  aria-label={`Desativar categoria ${category.name}`}
                  onClick={openDialogDeactivateCategory}
                >
                  <Icon as={Trash2Icon} boxSize="4" />
                </IconButton>
              </HStack>
            )}
          </Flex>

          <Text
            flex="1"
            fontSize="sm"
            lineClamp={2}
            color={{ _light: 'gray.600', _dark: 'gray.400' }}
          >
            {category.description ?? 'Sem descrição cadastrada.'}
          </Text>

          <SimpleGrid columns={3} gap="2" alignItems="flex-end">
            <For each={categoryCardStats}>
              {(categoryCardStat) => (
                <Box
                  key={categoryCardStat.key}
                  minW="0"
                  rounded="lg"
                  px="3"
                  py="2.5"
                  bg={{ _light: 'navy.400/10', _dark: 'blackAlpha.400' }}
                >
                  <Text
                    fontSize="lg"
                    fontWeight="bold"
                    lineHeight="short"
                    overflowWrap="anywhere"
                  >
                    {categoryCardStat.value}
                  </Text>
                  <Text
                    fontSize="xs"
                    color={{ _light: 'gray.500', _dark: 'gray.400' }}
                  >
                    {categoryCardStat.label}
                  </Text>
                </Box>
              )}
            </For>
          </SimpleGrid>
        </Stack>

        <Stack gap="3" mt="auto">
          <Separator
            borderColor={{ _light: 'gray.200', _dark: 'whiteAlpha.100' }}
          />

          {isCategoryActive && (
            <Button
              size="sm"
              variant="plain"
              onClick={manageCategoryServices}
              {...cardCategoryActionsCss}
            >
              Gerenciar serviços
              <Icon as={ArrowRightIcon} boxSize="4" />
            </Button>
          )}

          {!isCategoryActive && (
            <Button
              size="sm"
              variant="plain"
              loading={isPendingChangeCategoryStatus}
              onClick={activateCategory}
              {...cardCategoryActionsCss}
            >
              Ativar categoria
            </Button>
          )}
        </Stack>
      </Card.Root>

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

export default CardCategory
