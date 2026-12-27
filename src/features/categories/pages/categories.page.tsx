import {
  Box,
  Button,
  EmptyState,
  Flex,
  For,
  Icon,
  SimpleGrid,
  Text,
  VStack,
} from '@chakra-ui/react'
import { ChevronDown, SearchXIcon } from 'lucide-react'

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
      <EmptyState.Root>
        <EmptyState.Content>
          <EmptyState.Indicator>
            <SearchXIcon />
          </EmptyState.Indicator>
          <VStack textAlign="center">
            <EmptyState.Title>Ops, nada por aqui</EmptyState.Title>
            <EmptyState.Description>
              Nenhuma categoria encontrada no momento.
            </EmptyState.Description>
          </VStack>
        </EmptyState.Content>
      </EmptyState.Root>
    )
  }

  return (
    <Box spaceY="4" w="full">
      {isCategoriesTableViewMode && <TableCategories categories={categories} />}

      {!isCategoriesTableViewMode && (
        <Box
          maxH={{
            base: '70vh',
            lg: '42rem',
          }}
          overflowY="auto"
          px="1.5"
          py="4"
          tabIndex={0}
          aria-label="Categorias: role para ver todas"
        >
          <SimpleGrid
            columns={{
              base: 1,
              md: 2,
              xl: 3,
            }}
            gap="3"
            w="full"
          >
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
