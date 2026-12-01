import {
  Box,
  Button,
  Card,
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
import { ArrowRight, Layers, PencilLine, Trash2 } from 'lucide-react'

import { colorDefaultTheme } from '@/shared/constants/color-default-theme'
import { cardSectionCss } from '@/theme/styles/global-styles'

import { useCategoryActions } from '../hooks/use-category-actions'
import { useCategorySummary } from '../hooks/use-category-summary'
import type { CategoryListItemApiResponse } from '../types/category-api.type'
import DialogDeactivateCategory from './dialog-deactivate-category'
import DialogUpdateCategory from './dialog-update-category'

interface CardCategoryProps {
  category: CategoryListItemApiResponse
}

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
        shadow={{ _light: 'xs', _dark: 'sm' }}
        gap="4"
        h="full"
        p={{ base: '4', md: '5' }}
      >
        <Stack gap="4" opacity={isCategoryActive ? 1 : 0.55}>
          <Flex justify="space-between" align="start" gap="3">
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
                <Icon as={Layers} boxSize="5" color="colorPalette.fg" />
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

            <HStack gap="1" flexShrink="0">
              <IconButton
                size="sm"
                variant="subtle"
                rounded="lg"
                colorPalette={colorDefaultTheme}
                aria-label={`Editar categoria ${category.name}`}
                onClick={openDialogUpdateCategory}
              >
                <Icon as={PencilLine} boxSize="4" />
              </IconButton>

              {isCategoryActive && (
                <IconButton
                  size="sm"
                  variant="subtle"
                  rounded="lg"
                  colorPalette="red"
                  aria-label={`Desativar categoria ${category.name}`}
                  onClick={openDialogDeactivateCategory}
                >
                  <Icon as={Trash2} boxSize="4" />
                </IconButton>
              )}
            </HStack>
          </Flex>

          <Text
            fontSize="sm"
            color={{ _light: 'gray.600', _dark: 'gray.400' }}
            lineClamp={2}
          >
            {category.description ?? 'Sem descrição cadastrada.'}
          </Text>

          <SimpleGrid columns={3} gap="2">
            <For each={categoryCardStats}>
              {(categoryCardStat) => (
                <Box
                  key={categoryCardStat.key}
                  minW="0"
                  rounded="lg"
                  px="3"
                  py="2.5"
                  bg={{ _light: 'gray.100', _dark: 'blackAlpha.400' }}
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
              alignSelf="start"
              size="sm"
              variant="plain"
              px="0"
              fontWeight="semibold"
              color={{ _light: 'sea.600', _dark: 'sea.400' }}
              _hover={{ color: { _light: 'sea.700', _dark: 'sea.300' } }}
              onClick={manageCategoryServices}
            >
              Gerenciar serviços
              <Icon as={ArrowRight} boxSize="4" />
            </Button>
          )}

          {!isCategoryActive && (
            <Button
              alignSelf="start"
              size="sm"
              variant="plain"
              px="0"
              fontWeight="semibold"
              color={{ _light: 'sea.600', _dark: 'sea.400' }}
              _hover={{ color: { _light: 'sea.700', _dark: 'sea.300' } }}
              loading={isPendingChangeCategoryStatus}
              disabled={isPendingChangeCategoryStatus}
              onClick={activateCategory}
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
