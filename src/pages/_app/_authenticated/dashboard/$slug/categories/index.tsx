import {
  Alert,
  Box,
  Button,
  Card,
  Flex,
  For,
  HStack,
  Icon,
  Separator,
  Skeleton,
  Stack,
} from '@chakra-ui/react'
import { createFileRoute, getRouteApi } from '@tanstack/react-router'
import { Plus, TagsIcon } from 'lucide-react'

import Header from '@/components/layout/header'
import ViewModeToggle from '@/components/layout/view-mode-toggle/view-mode-toggle'
import SearchPage from '@/components/search-page'
import CategoryStatusFilterTabs from '@/features/categories/components/category-status-filter-tabs'
import DialogCreateCategory from '@/features/categories/components/dialog-create-category'
import { CATEGORY_VIEW_MODE_OPTIONS } from '@/features/categories/constants/category-view-mode-options'
import { useCategoriesPage } from '@/features/categories/hooks/use-categories-page'
import CategoriesListPage from '@/features/categories/pages/categories.page'
import { CategoryRouteSearchSchema } from '@/features/categories/schemas/category-route-search.schema'
import { PERMISSION_ACTIONS, RESOURCES } from '@/shared/constants/permission'
import { validateRoutePermission } from '@/shared/validations/validate-route-permission'
import { cardSectionCss } from '@/theme/styles/global-styles'

export const Route = createFileRoute(
  '/_app/_authenticated/dashboard/$slug/categories/',
)({
  beforeLoad: ({ context }) =>
    validateRoutePermission(context.member.memberContext, {
      resource: RESOURCES.CATEGORY,
      action: PERMISSION_ACTIONS.READ,
    }),
  validateSearch: CategoryRouteSearchSchema,
  component: CategoriesPage,
  head: () => ({
    meta: [
      {
        title: 'Categorias | Agendros',
      },
    ],
  }),
})

const dashboardSlugRoute = getRouteApi('/_app/_authenticated/dashboard/$slug')

function CategoriesPage() {
  const { establishment } = dashboardSlugRoute.useLoaderData()
  const {
    categories,
    totalCategories,
    categoriesError,
    categoriesScopeKey,
    categoryStatusFilter,
    categoryViewMode,
    hasMoreCategories,
    isLoadingCategories,
    isLoadingMoreCategories,
    isCategoriesTableViewMode,
    isOpenDialogCreateCategory,
    changeCategoryStatusFilter,
    changeCategoryViewMode,
    loadMoreCategories,
    retryCategories,
    openDialogCreateCategory,
    handleResetCategories,
    setIsOpenDialogCreateCategory,
  } = useCategoriesPage(establishment.id)

  return (
    <Box key={categoriesScopeKey} spaceY={{ base: '4', lg: '6' }} pb="4">
      <Header.Root justify="space-between" align="center">
        <HStack align="center">
          <Header.Icon icon={TagsIcon} />
          <Header.Title>Categorias</Header.Title>
        </HStack>

        <Button
          colorPalette="brand"
          rounded="lg"
          size="xs"
          onClick={openDialogCreateCategory}
        >
          <Icon as={Plus} boxSize="5" />
          Nova categoria
        </Button>
      </Header.Root>

      <Box spaceY="4">
        <Flex align="center" justify="space-between" gap="2" flexWrap="wrap">
          <Flex align="center" gap="2" flexWrap="wrap">
            <SearchPage />

            <CategoryStatusFilterTabs
              categoryStatusFilter={categoryStatusFilter}
              onChangeCategoryStatusFilter={changeCategoryStatusFilter}
            />

            {categories.length > 5 && (
              <>
                <Separator
                  orientation="vertical"
                  h="6"
                  borderColor={{
                    _light: 'gray.200',
                    _dark: 'gray.500',
                  }}
                  display={{
                    base: 'none',
                    md: 'block',
                  }}
                />

                <Button
                  size="xs"
                  rounded="lg"
                  colorPalette="emerald"
                  variant="surface"
                  onClick={handleResetCategories}
                >
                  Resetar listagem
                </Button>
              </>
            )}
          </Flex>

          <ViewModeToggle
            options={CATEGORY_VIEW_MODE_OPTIONS}
            value={categoryViewMode}
            onValueChange={changeCategoryViewMode}
          />
        </Flex>

        {categoriesError && (
          <Alert.Root status="error" rounded="lg">
            <Alert.Indicator />
            <Alert.Title>{categoriesError.message}</Alert.Title>
            <Button rounded="lg" onClick={retryCategories} size="sm">
              Tentar novamente
            </Button>
          </Alert.Root>
        )}

        {isLoadingCategories && (
          <Stack gap="2" w="full">
            <For each={[1, 2, 3]}>
              {(skeletonItem) => (
                <Skeleton
                  key={skeletonItem}
                  height="60px"
                  rounded="lg"
                  bg={{ _light: 'gray.200', _dark: 'gray.700/70' }}
                />
              )}
            </For>
          </Stack>
        )}

        {!isLoadingCategories && !categoriesError && (
          <Card.Root variant="outline" css={cardSectionCss}>
            <CategoriesListPage
              categories={categories}
              totalCategories={totalCategories}
              hasMoreCategories={hasMoreCategories}
              isLoadingMoreCategories={isLoadingMoreCategories}
              isCategoriesTableViewMode={isCategoriesTableViewMode}
              onLoadMoreCategories={loadMoreCategories}
              onCreateCategory={openDialogCreateCategory}
            />
          </Card.Root>
        )}
      </Box>

      <DialogCreateCategory
        open={isOpenDialogCreateCategory}
        onOpenChange={setIsOpenDialogCreateCategory}
      />
    </Box>
  )
}
