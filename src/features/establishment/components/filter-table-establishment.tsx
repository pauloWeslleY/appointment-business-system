import {
  Box,
  Flex,
  For,
  HStack,
  Portal,
  RadioCard,
  Select,
} from '@chakra-ui/react'

import SearchPage from '@/components/search-page'
import {
  contentCss,
  inputFieldCss,
  menuItemCss,
} from '@/theme/styles/global-styles'

import { loadRadioOpeningEstablishment } from '../constants/options-opening-establishment'
import { loadSelectStatusUpdateEstablishment } from '../constants/options-status-establishment'
import { useFilterTableEstablishment } from '../hooks/use-filter-table-establishment'
import type { EstablishmentStatusType } from '../types/establishment-status.type'

interface FilterTableEstablishmentProps {
  startEstablishmentTableTransition: React.TransitionStartFunction
}

const FilterTableEstablishment = ({
  startEstablishmentTableTransition,
}: FilterTableEstablishmentProps) => {
  const {
    establishmentTableFilters,
    establishmentOpeningFilterColor,
    clearEstablishmentStatusFilter,
    changeEstablishmentStatusFilter,
    changeEstablishmentOpeningFilter,
  } = useFilterTableEstablishment(startEstablishmentTableTransition)

  return (
    <Box spaceY="2">
      <Flex gap="2" align="center" flexWrap="wrap">
        <SearchPage
          flex={{
            base: '1',
            lg: 'initial',
          }}
          w={{
            base: 'auto',
            lg: '350px',
          }}
        />

        <Select.Root
          variant="subtle"
          size="sm"
          flex={{
            base: '1',
            lg: 'initial',
          }}
          w={{
            base: 'auto',
            lg: '250px',
          }}
          multiple
          collection={loadSelectStatusUpdateEstablishment}
          value={establishmentTableFilters.status}
          onValueChange={(statusSelection) =>
            changeEstablishmentStatusFilter(
              statusSelection.value as EstablishmentStatusType[],
            )
          }
        >
          <Select.HiddenSelect />
          <Select.Control>
            <Select.Trigger {...inputFieldCss}>
              <Select.ValueText placeholder="Selecione o status" />
            </Select.Trigger>
            <Select.IndicatorGroup>
              <Select.ClearTrigger onClick={clearEstablishmentStatusFilter} />
              <Select.Indicator />
            </Select.IndicatorGroup>
          </Select.Control>
          <Portal>
            <Select.Positioner>
              <Select.Content css={contentCss}>
                {loadSelectStatusUpdateEstablishment.items.map((status) => (
                  <Select.Item
                    item={status}
                    key={status.value}
                    {...menuItemCss}
                  >
                    {status.label}
                    <Select.ItemIndicator />
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Positioner>
          </Portal>
        </Select.Root>
      </Flex>

      <RadioCard.Root
        value={establishmentTableFilters.opening}
        onValueChange={(openingSelection) =>
          changeEstablishmentOpeningFilter(openingSelection.value)
        }
        colorPalette={establishmentOpeningFilterColor}
        variant="surface"
        size="sm"
      >
        <Flex
          direction={{
            base: 'column',
            md: 'row',
          }}
          align={{
            base: 'stretch',
            md: 'center',
          }}
          gap={{
            base: '2',
            md: '4',
          }}
        >
          <RadioCard.Label>Funcionamento: </RadioCard.Label>
          <HStack
            align="stretch"
            w={{
              base: 'full',
              md: 'auto',
            }}
          >
            <For each={loadRadioOpeningEstablishment}>
              {(openingOption) => (
                <RadioCard.Item
                  key={openingOption.value}
                  value={openingOption.value}
                  rounded="lg"
                  borderColor={{
                    _light: 'gray.200',
                    _dark: 'secondary.500/20',
                  }}
                  flex={{
                    base: '1',
                    md: 'initial',
                  }}
                >
                  <RadioCard.ItemHiddenInput />
                  <RadioCard.ItemControl
                    display="flex"
                    alignItems="center"
                    justifyContent={{
                      base: 'center',
                      md: 'flex-start',
                    }}
                  >
                    <RadioCard.ItemText>
                      {openingOption.label}
                    </RadioCard.ItemText>
                    <RadioCard.ItemIndicator />
                  </RadioCard.ItemControl>
                </RadioCard.Item>
              )}
            </For>
          </HStack>
        </Flex>
      </RadioCard.Root>
    </Box>
  )
}

export default FilterTableEstablishment
