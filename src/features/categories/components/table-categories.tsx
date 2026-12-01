import { For, Table, Text } from '@chakra-ui/react'
import { AnimatePresence, motion } from 'motion/react'
import { Fragment } from 'react'

import { tableColumnsCss, tableRowsCss } from '@/theme/styles/global-styles'

import { useTableCategories } from '../hooks/use-table-categories'
import type { CategoryListItemApiResponse } from '../types/category-api.type'
import CategoryTableRow from './category-table-row'
import CategoryTableRowDetails from './category-table-row-details'

interface TableCategoriesProps {
  categories: CategoryListItemApiResponse[]
}

const TableCategories = ({ categories }: TableCategoriesProps) => {
  const {
    categoryTableColumns,
    categoryDetailsColumnSpan,
    categoryDetailsAnimationDuration,
    categoryTableRows,
    toggleCategoryDetails,
  } = useTableCategories(categories)

  return (
    <Table.ScrollArea
      tabIndex={0}
      maxW="full"
      aria-label="Categorias: role para ver todas as colunas"
      rounded="lg"
    >
      <Table.Root variant="outline" minW="60rem">
        <Table.Header>
          <Table.Row {...tableRowsCss}>
            <Table.ColumnHeader w="12" {...tableColumnsCss}>
              <Text srOnly>Expandir detalhes</Text>
            </Table.ColumnHeader>

            <For each={categoryTableColumns}>
              {(categoryTableColumn) => (
                <Table.ColumnHeader
                  key={categoryTableColumn}
                  textTransform="uppercase"
                  fontSize="xs"
                  {...tableColumnsCss}
                >
                  {categoryTableColumn}
                </Table.ColumnHeader>
              )}
            </For>

            <Table.ColumnHeader
              textAlign="right"
              textTransform="uppercase"
              fontSize="xs"
              {...tableColumnsCss}
            >
              Ações
            </Table.ColumnHeader>
          </Table.Row>
        </Table.Header>

        <Table.Body>
          <For each={categoryTableRows}>
            {(categoryTableRow) => (
              <Fragment key={categoryTableRow.category.id}>
                <CategoryTableRow
                  category={categoryTableRow.category}
                  categoryDetailsId={categoryTableRow.categoryDetailsId}
                  isCategoryExpanded={categoryTableRow.isCategoryExpanded}
                  onToggleCategoryDetails={toggleCategoryDetails}
                />

                <AnimatePresence initial={false}>
                  {categoryTableRow.isCategoryExpanded && (
                    <Table.Row
                      id={categoryTableRow.categoryDetailsId}
                      {...tableRowsCss}
                    >
                      <Table.Cell colSpan={categoryDetailsColumnSpan} p="0">
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: categoryDetailsAnimationDuration,
                            ease: [0.4, 0, 0.2, 1] as const,
                          }}
                          style={{ overflow: 'hidden' }}
                        >
                          <CategoryTableRowDetails
                            category={categoryTableRow.category}
                          />
                        </motion.div>
                      </Table.Cell>
                    </Table.Row>
                  )}
                </AnimatePresence>
              </Fragment>
            )}
          </For>
        </Table.Body>
      </Table.Root>
    </Table.ScrollArea>
  )
}

export default TableCategories
