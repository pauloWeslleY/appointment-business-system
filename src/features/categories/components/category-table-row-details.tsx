import {
  Alert,
  Box,
  Button,
  Card,
  For,
  Icon,
  SimpleGrid,
  Skeleton,
  Stack,
  Stat,
  Text,
} from '@chakra-ui/react'
import { ArrowRight } from 'lucide-react'

import { cardSectionCss, skeletonCss } from '@/theme/styles/global-styles'

import { useCategoryTableRowDetails } from '../hooks/use-category-table-row-details'
import { useManageCategoryServices } from '../hooks/use-manage-category-services'
import type { CategoryListItemApiResponse } from '../types/category-api.type'

interface CategoryTableRowDetailsProps {
  category: CategoryListItemApiResponse
}

export default function CategoryTableRowDetails({
  category,
}: CategoryTableRowDetailsProps) {
  const {
    categoryServiceCountItems,
    isLoadingCategoryServiceCount,
    categoryServiceCountError,
    retryCategoryServiceCount,
  } = useCategoryTableRowDetails(category.id)
  const { manageCategoryServices } = useManageCategoryServices(category.id)

  if (categoryServiceCountError) {
    return (
      <Stack p={{ base: '2', md: '4' }}>
        <Alert.Root status="error" variant="surface" rounded="lg">
          <Alert.Indicator />
          <Stack align="start">
            <Alert.Title>
              Não foi possível carregar os serviços da categoria.
            </Alert.Title>
            <Alert.Description>
              {categoryServiceCountError.message}
            </Alert.Description>
            <Button
              rounded="lg"
              type="button"
              size="sm"
              variant="outline"
              onClick={retryCategoryServiceCount}
            >
              Tentar novamente
            </Button>
          </Stack>
        </Alert.Root>
      </Stack>
    )
  }

  if (isLoadingCategoryServiceCount) {
    return (
      <Stack
        role="status"
        aria-label="Carregando serviços da categoria"
        gap="4"
        p={{ base: '2', md: '4' }}
      >
        <Skeleton h="20" css={skeletonCss} />
      </Stack>
    )
  }

  return (
    <Stack gap="4" p={{ base: '2', md: '4' }}>
      <Card.Root variant="outline" css={cardSectionCss} gap="4">
        <Stack gap="1">
          <Text
            fontSize="md"
            fontWeight="medium"
            color={{ _light: 'sea.600', _dark: 'sea.400' }}
          >
            {category.name}
          </Text>
          <Text fontSize="sm" color={{ _light: 'gray.600', _dark: 'gray.400' }}>
            {category.description ?? 'Sem descrição cadastrada.'}
          </Text>
        </Stack>

        <Box spaceY="2">
          <Text
            fontSize="sm"
            fontWeight="medium"
            color={{ _light: 'slate.600', _dark: 'slate.400' }}
          >
            Informações da categoria
          </Text>

          <SimpleGrid columns={{ base: 1, md: 3 }} gap="2">
            <For each={categoryServiceCountItems}>
              {(categoryServiceCountItem) => (
                <Stat.Root
                  key={categoryServiceCountItem.label}
                  colorPalette={categoryServiceCountItem.colorPalette}
                  bg={{ _light: 'gray.50', _dark: 'slate.900' }}
                  borderWidth="1px"
                  borderColor={{ _light: 'gray.200', _dark: 'slate.800' }}
                  rounded="lg"
                  p="3"
                >
                  <Stat.Label>{categoryServiceCountItem.label}</Stat.Label>
                  <Stat.ValueText color="colorPalette.500">
                    {categoryServiceCountItem.value}
                  </Stat.ValueText>
                </Stat.Root>
              )}
            </For>
          </SimpleGrid>
        </Box>

        <Button
          alignSelf="end"
          size="sm"
          variant="ghost"
          rounded="lg"
          colorPalette="brand"
          onClick={manageCategoryServices}
        >
          Gerenciar serviços
          <Icon as={ArrowRight} boxSize="4" />
        </Button>
      </Card.Root>
    </Stack>
  )
}
