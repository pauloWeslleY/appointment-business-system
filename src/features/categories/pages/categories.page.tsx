import {
  Alert,
  Box,
  Button,
  Flex,
  For,
  Icon,
  SimpleGrid,
  Text,
} from '@chakra-ui/react'
import { ChevronDown, Plus } from 'lucide-react'

import CardCategory from '../components/card-category'
import CardCreateCategory from '../components/card-create-category'
import TableCategories from '../components/table-categories'
import type { CategoryListItemApiResponse } from '../types/category-api.type'

interface CategoriesListPageProps {
  categories: CategoryListItemApiResponse[]
  totalCategories: number
  hasMoreCategories: boolean
  isLoadingMoreCategories: boolean
  isCategoriesTableViewMode: boolean
  onLoadMoreCategories: () => void
  onCreateCategory: () => void
}

const CategoriesListPage = ({
  categories,
  totalCategories,
  hasMoreCategories,
  isLoadingMoreCategories,
  isCategoriesTableViewMode,
  onLoadMoreCategories,
  onCreateCategory,
}: CategoriesListPageProps) => {
  const hasCategories = categories.length > 0

  if (!hasCategories) {
    return (
      <Alert.Root status="info" rounded="xl">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>Nenhuma categoria encontrada</Alert.Title>
          <Alert.Description>
            Crie uma categoria ou ajuste os filtros para ver os resultados.
          </Alert.Description>
        </Alert.Content>
        <Button
          size="sm"
          rounded="lg"
          colorPalette="brand"
          alignSelf="center"
          onClick={onCreateCategory}
        >
          <Icon as={Plus} boxSize="4" />
          Criar categoria
        </Button>
      </Alert.Root>
    )
  }

  return (
    <Box spaceY="4" w="full">
      {isCategoriesTableViewMode && <TableCategories categories={categories} />}

      {!isCategoriesTableViewMode && (
        <Box
          maxH={{ base: '70vh', lg: '42rem' }}
          overflowY="auto"
          px="1.5"
          py="4"
          tabIndex={0}
          aria-label="Categorias: role para ver todas"
        >
          <SimpleGrid columns={{ base: 1, md: 2, xl: 3 }} gap="3" w="full">
            <For each={categories}>
              {(category) => (
                <CardCategory key={category.id} category={category} />
              )}
            </For>

            <CardCreateCategory onCreateCategory={onCreateCategory} />
          </SimpleGrid>
        </Box>
      )}

      <Flex
        justify="space-between"
        align="center"
        gap="3"
        flexWrap="wrap"
        w="full"
      >
        <Text fontSize="sm" color="gray.400">
          Exibindo {categories.length} de {totalCategories} categorias
        </Text>

        {hasMoreCategories && (
          <Button
            size="sm"
            variant="outline"
            rounded="lg"
            colorPalette="brand"
            loading={isLoadingMoreCategories}
            disabled={isLoadingMoreCategories}
            onClick={onLoadMoreCategories}
          >
            Carregar mais
            <Icon as={ChevronDown} boxSize="4" />
          </Button>
        )}
      </Flex>
    </Box>
  )
}

export default CategoriesListPage
