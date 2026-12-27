import { Box, Flex, Portal, Select, Stack } from '@chakra-ui/react'
import type { ReactNode } from 'react'

import SearchPage from '@/components/search-page'
import { colorDefaultTheme } from '@/shared/constants/color-default-theme'
import {
  contentCss,
  inputFieldCss,
  menuItemCss,
} from '@/theme/styles/global-styles'

import {
  collectionStatusTaxInformation,
  mapColorsStatusLegalEntity,
} from '../helpers/map-tax-information'
import {
  collectionLimitTaxInformation,
  useFilterTableTaxInformation,
} from '../hooks/use-filter-table-tax-information'
import type { LegalEntityStatus } from '../types/tax-information-status.type'

interface FilterTableTaxInformationProps {
  children?: ReactNode
  startTransition: React.TransitionStartFunction
}

const FilterTableTaxInformation = ({
  children,
  startTransition,
}: FilterTableTaxInformationProps) => {
  const {
    limitTaxInformation,
    statusTaxInformation,
    onChangeLimitTaxInformation,
    onChangeStatusTaxInformation,
    clearSelectTaxInformation,
  } = useFilterTableTaxInformation(startTransition)

  return (
    <Flex align="center" gap="2" flexWrap="wrap">
      <SearchPage />

      <Stack
        direction="row"
        align="center"
        w={{
          base: 'full',
          md: 'auto',
        }}
      >
        <Select.Root
          colorPalette={colorDefaultTheme}
          variant="subtle"
          size="sm"
          collection={collectionLimitTaxInformation}
          w={{
            base: 'full',
            md: '250px',
          }}
          minW="0"
          maxW="full"
          value={[limitTaxInformation.toString()]}
          onValueChange={(e) => onChangeLimitTaxInformation(e.value)}
        >
          <Select.HiddenSelect />
          <Select.Control>
            <Select.Trigger {...inputFieldCss}>
              <Select.ValueText placeholder="Itens por página" />
            </Select.Trigger>
            <Select.IndicatorGroup>
              <Select.ClearTrigger
                onClick={() => clearSelectTaxInformation('limit')}
              />
              <Select.Indicator />
            </Select.IndicatorGroup>
          </Select.Control>
          <Portal>
            <Select.Positioner>
              <Select.Content css={contentCss}>
                {collectionLimitTaxInformation.items.map((pageSize) => (
                  <Select.Item
                    key={pageSize.value}
                    item={pageSize}
                    {...menuItemCss}
                  >
                    <Select.ItemText>{pageSize.label}</Select.ItemText>
                    <Select.ItemIndicator />
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Positioner>
          </Portal>
        </Select.Root>

        <Select.Root
          colorPalette={colorDefaultTheme}
          variant="subtle"
          size="sm"
          collection={collectionStatusTaxInformation}
          w={{ base: 'full', md: '250px' }}
          minW="0"
          maxW="full"
          multiple
          value={statusTaxInformation.map(String)}
          onValueChange={(e) => onChangeStatusTaxInformation(e.value)}
        >
          <Select.HiddenSelect />
          <Select.Control>
            <Select.Trigger {...inputFieldCss}>
              <Select.ValueText placeholder="Status" />
            </Select.Trigger>
            <Select.IndicatorGroup>
              <Select.ClearTrigger
                onClick={() => clearSelectTaxInformation('status')}
              />
              <Select.Indicator />
            </Select.IndicatorGroup>
          </Select.Control>
          <Portal>
            <Select.Positioner>
              <Select.Content css={contentCss}>
                {collectionStatusTaxInformation.items.map((status) => (
                  <Select.Item
                    key={status.value}
                    item={status}
                    {...menuItemCss}
                  >
                    <Box
                      boxSize="4"
                      rounded="sm"
                      bg={bgcolorStatusLegalEntity(status.value)}
                    />
                    <Select.ItemText>{status.label}</Select.ItemText>
                    <Select.ItemIndicator />
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Positioner>
          </Portal>
        </Select.Root>
      </Stack>

      {children}
    </Flex>
  )
}

function bgcolorStatusLegalEntity(status: string) {
  const bgColor = mapColorsStatusLegalEntity[status as LegalEntityStatus]
  return `${bgColor}.500`
}

export default FilterTableTaxInformation
