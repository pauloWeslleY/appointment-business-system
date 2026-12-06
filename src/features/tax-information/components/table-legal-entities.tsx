import {
  Alert,
  Box,
  Button,
  EmptyState,
  For,
  Icon,
  Menu,
  Portal,
  Skeleton,
  Stack,
  Table,
  VStack,
} from '@chakra-ui/react'
import { EyeIcon, PencilIcon, SearchXIcon } from 'lucide-react'

import Loader from '@/components/loader'
import {
  contentCss,
  menuItemCss,
  skeletonCss,
} from '@/theme/styles/global-styles'

import { DIALOG_TABLE_TAX_INFORMATION } from '../constants/dialog-table-tax-information.constants'
import { useTableLegalEntities } from '../hooks/use-table-legal-entities'
import DialogDocumentTaxInformation from './dialog-document-tax-information'
import DialogFormUpdateTaxInformation from './dialog-update-tax-information'
import FilterTableTaxInformation from './filter-table-tax-information'
import TaxInformationTableHeader from './tax-information-table-header'
import TaxInformationTableRow from './tax-information-table-row'

const LegalEntitiesTable = () => {
  const {
    anchorElement,
    disabledNextCursor,
    legalEntitiesTable,
    isErrorListLegalEntities,
    isLoadingListLegalEntities,
    isPendingTableLegalEntities,
    isFetchingNextLegalEntitiesPage,
    hasNextLegalEntitiesPageError,
    hasMoreLegalEntities,
    searchParamsTaxInformation,
    messageErrorLegalEntities,
    menuOpenTableActionsLegalEntities,
    startTransition,
    handleNextCursorTaxInformation,
    handleOpenDialogTaxInformation,
    handleMenuTableActionsLegalEntities,
    handleMenuOpenTableActionsLegalEntities,
  } = useTableLegalEntities()

  if (isLoadingListLegalEntities) {
    return (
      <Stack gap="2" mt="4">
        <For each={[1, 2, 3]}>
          {(item) => (
            <Skeleton key={item} h="20px" w="full" css={skeletonCss} />
          )}
        </For>
      </Stack>
    )
  }

  if (isErrorListLegalEntities) {
    return (
      <Alert.Root status="error" variant="subtle" rounded="lg" mt="4">
        <Alert.Indicator />
        <Alert.Title>{messageErrorLegalEntities}</Alert.Title>
      </Alert.Root>
    )
  }

  return (
    <Box mt="4" spaceY="4">
      <FilterTableTaxInformation startTransition={startTransition}>
        {hasMoreLegalEntities && (
          <Button
            size="xs"
            rounded="lg"
            loading={isFetchingNextLegalEntitiesPage}
            disabled={disabledNextCursor}
            onClick={handleNextCursorTaxInformation}
          >
            {hasNextLegalEntitiesPageError
              ? 'Tentar novamente'
              : 'Carregar mais'}
          </Button>
        )}
      </FilterTableTaxInformation>

      {legalEntitiesTable.length === 0 && (
        <EmptyState.Root>
          <EmptyState.Content>
            <EmptyState.Indicator>
              <SearchXIcon />
            </EmptyState.Indicator>
            <VStack textAlign="center">
              <EmptyState.Title>
                Não foram encontradas entidades legais
              </EmptyState.Title>
              <EmptyState.Description>
                Nenhuma entidade legal foi encontrada com os critérios de busca
                fornecidos.
              </EmptyState.Description>
            </VStack>
          </EmptyState.Content>
        </EmptyState.Root>
      )}

      {isPendingTableLegalEntities && (
        <Loader message="Carregando dados..." h="50px" />
      )}

      {!isPendingTableLegalEntities && (
        <>
          {legalEntitiesTable.length > 0 && (
            <Table.ScrollArea
              aria-label="Cadastros fiscais: role para ver todas as colunas"
              tabIndex={0}
              maxW="full"
              rounded="lg"
            >
              <Table.Root variant="outline" minW="36rem">
                <TaxInformationTableHeader />

                <Table.Body>
                  <For each={legalEntitiesTable}>
                    {(taxInformation) => (
                      <TaxInformationTableRow
                        key={taxInformation.id}
                        taxInformation={taxInformation}
                        onMenuOpenTableActionsLegalEntities={
                          handleMenuOpenTableActionsLegalEntities
                        }
                      />
                    )}
                  </For>
                </Table.Body>
              </Table.Root>
            </Table.ScrollArea>
          )}
        </>
      )}

      <Menu.Root
        open={menuOpenTableActionsLegalEntities}
        onOpenChange={(e) => handleMenuTableActionsLegalEntities(e.open)}
        positioning={{
          placement: 'bottom-end',
          getAnchorElement: () => anchorElement,
        }}
      >
        <Portal>
          <Menu.Positioner>
            <Menu.Content {...contentCss}>
              <For
                each={[
                  {
                    value: 'update',
                    label: 'Editar',
                    icon: PencilIcon,
                    onClick: () =>
                      handleOpenDialogTaxInformation(
                        true,
                        DIALOG_TABLE_TAX_INFORMATION.UPDATE,
                      ),
                  },
                  {
                    value: 'view',
                    label: 'Ver detalhes',
                    icon: EyeIcon,
                    onClick: () =>
                      handleOpenDialogTaxInformation(
                        true,
                        DIALOG_TABLE_TAX_INFORMATION.SUMMARY,
                      ),
                  },
                ]}
              >
                {(item) => (
                  <Menu.Item
                    {...menuItemCss}
                    value={item.value}
                    onClick={item.onClick}
                  >
                    <Icon as={item.icon} boxSize="4" />
                    <Box flex="1">{item.label}</Box>
                  </Menu.Item>
                )}
              </For>
            </Menu.Content>
          </Menu.Positioner>
        </Portal>
      </Menu.Root>

      <DialogFormUpdateTaxInformation
        open={searchParamsTaxInformation.openDialogUpdate}
        onOpen={(open) =>
          handleOpenDialogTaxInformation(
            open,
            DIALOG_TABLE_TAX_INFORMATION.UPDATE,
          )
        }
      />

      <DialogDocumentTaxInformation
        open={searchParamsTaxInformation.openDialogSummary}
        onOpen={(open) =>
          handleOpenDialogTaxInformation(
            open,
            DIALOG_TABLE_TAX_INFORMATION.SUMMARY,
          )
        }
      />
    </Box>
  )
}

export default LegalEntitiesTable
