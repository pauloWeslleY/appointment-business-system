import {
  Badge,
  Button,
  CloseButton,
  DataList,
  Dialog,
  For,
  Portal,
  Skeleton,
} from '@chakra-ui/react'
import { useQuery } from '@tanstack/react-query'

import { toaster } from '@/components/ui/toaster'
import { formattedDateAndHours } from '@/shared/utils/formatted-date'
import { contentCss } from '@/theme/styles/global-styles'

import {
  mapColorsStatusLegalEntity,
  mapLabelsStatusLegalEntity,
} from '../helpers/map-tax-information'
import { sessionStorageSelectedLegalEntity } from '../helpers/tax-information-session-storage'
import { taxInformationDocumentQueryOptions } from '../queries/tax-information.query-options'
import { mapTaxIdType } from '../types/tax-id.type'
import { type MapStatusLegalEntityType } from '../types/tax-information-status.type'

interface DialogDocumentTaxInformationProps {
  open: boolean
  onOpen: (open: boolean) => void
}

const DialogDocumentTaxInformation = ({
  open,
  onOpen,
}: DialogDocumentTaxInformationProps) => {
  const selectedLegalEntityId = sessionStorageSelectedLegalEntity.get()
  const {
    data: taxInformationDocument,
    error: errorTaxInformationDocument,
    isLoading: isLoadingTaxInformationDocument,
  } = useQuery(taxInformationDocumentQueryOptions(selectedLegalEntityId ?? ''))

  const handleDialogDocumentTaxInformation = (open: boolean) => {
    if (errorTaxInformationDocument) {
      toaster.error({
        title: 'Erro ao carregar informações fiscais',
        description: errorTaxInformationDocument.message,
      })

      return
    }

    onOpen(open)
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(e) => handleDialogDocumentTaxInformation(e.open)}
      placement="center"
      motionPreset="slide-in-bottom"
      size={{ lgDown: 'xs', lg: 'sm' }}
    >
      <Portal>
        <Dialog.Backdrop backdropFilter="blur(4px)" bg="blackAlpha.300" />
        <Dialog.Positioner px={{ smDown: '3' }}>
          <Dialog.Content css={contentCss}>
            <Dialog.Header>
              <Dialog.Title>Informações dos Dados Fiscais</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              {isLoadingTaxInformationDocument && (
                <Skeleton w="full" h="100px" rounded="lg" />
              )}

              {!isLoadingTaxInformationDocument && taxInformationDocument && (
                <DataList.Root>
                  <For
                    each={[
                      {
                        label: 'Razão Social',
                        value: taxInformationDocument.legalEntity.legalName,
                      },
                      {
                        label: 'Nome fantasia',
                        value: taxInformationDocument.legalEntity.tradeName,
                      },
                      {
                        label: 'Tipo do documento',
                        value: taxInformationDocument.legalEntity.taxIdType,
                      },
                      {
                        label: 'Documento',
                        value: mapTaxIdType(
                          taxInformationDocument.legalEntity.taxId,
                          taxInformationDocument.legalEntity.taxIdType,
                        ),
                      },
                      {
                        label: 'Status',
                        value: taxInformationDocument.legalEntity.status,
                      },
                      {
                        label: 'Criado em',
                        value: formattedDateAndHours(
                          taxInformationDocument.legalEntity.createdAt,
                          true,
                        ),
                      },
                      {
                        label: 'Ultima atualização em',
                        value: formattedDateAndHours(
                          taxInformationDocument.legalEntity.updatedAt,
                          true,
                        ),
                      },
                    ]}
                  >
                    {(legalEntity) => (
                      <DataList.Item key={legalEntity.label}>
                        <DataList.ItemLabel>
                          {legalEntity.label}
                        </DataList.ItemLabel>
                        <DataList.ItemValue>
                          {legalEntity.label === 'Status' ? (
                            <Badge
                              size="sm"
                              variant="subtle"
                              rounded="lg"
                              colorPalette={
                                mapColorsStatusLegalEntity[
                                  legalEntity.value as MapStatusLegalEntityType
                                ]
                              }
                            >
                              {
                                mapLabelsStatusLegalEntity[
                                  legalEntity.value as MapStatusLegalEntityType
                                ]
                              }
                            </Badge>
                          ) : (
                            legalEntity.value
                          )}
                        </DataList.ItemValue>
                      </DataList.Item>
                    )}
                  </For>
                </DataList.Root>
              )}
            </Dialog.Body>
            <Dialog.Footer flexWrap="wrap" gap="2">
              <Dialog.ActionTrigger asChild>
                <Button
                  rounded="lg"
                  size="xs"
                  colorPalette="red"
                  disabled={isLoadingTaxInformationDocument}
                >
                  Fechar
                </Button>
              </Dialog.ActionTrigger>
            </Dialog.Footer>
            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" rounded="full" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  )
}

export default DialogDocumentTaxInformation
