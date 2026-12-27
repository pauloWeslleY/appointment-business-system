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
  startTransition: React.TransitionStartFunction
}

const FilterTableEstablishment = ({
  startTransition,
}: FilterTableEstablishmentProps) => {
  const {
    filterSearchParamsTableEstablishment,
    colorOpeningEstablishment,
    clearStatusEstablishment,
    onChangeStatusEstablishment,
    onChangeOpeningEstablishment,
  } = useFilterTableEstablishment(startTransition)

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
          value={filterSearchParamsTableEstablishment.status}
          onValueChange={(details) =>
            onChangeStatusEstablishment(
              details.value as EstablishmentStatusType[],
            )
          }
        >
          <Select.HiddenSelect />
          <Select.Control>
            <Select.Trigger {...inputFieldCss}>
              <Select.ValueText placeholder="Selecione o status" />
            </Select.Trigger>
            <Select.IndicatorGroup>
              <Select.ClearTrigger onClick={clearStatusEstablishment} />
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
        value={filterSearchParamsTableEstablishment.opening}
        onValueChange={(e) => onChangeOpeningEstablishment(e.value)}
        colorPalette={colorOpeningEstablishment}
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
              {(item) => (
                <RadioCard.Item
                  key={item.value}
                  value={item.value}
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
                    <RadioCard.ItemText>{item.label}</RadioCard.ItemText>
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
