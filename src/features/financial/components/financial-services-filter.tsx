import { For, Portal, Select, Spinner } from '@chakra-ui/react'

import {
  contentCss,
  inputFieldCss,
  menuItemCss,
} from '@/theme/styles/global-styles'

import { useFinancialServicesFilter } from '../hooks/use-financial-services-filter'

const FinancialServicesFilter = () => {
  const {
    selectedServiceIds,
    financialServiceOptions,
    isLoadingFinancialServiceOptions,
    isFinancialServicesFilterDisabled,
    changeSelectedFinancialServices,
    clearSelectedFinancialServices,
  } = useFinancialServicesFilter()

  return (
    <Select.Root
      multiple
      size="sm"
      variant="subtle"
      minW="0"
      maxW="full"
      w={{ base: 'full', md: '250px' }}
      collection={financialServiceOptions}
      disabled={isFinancialServicesFilterDisabled}
      value={selectedServiceIds}
      onValueChange={(serviceSelection) =>
        changeSelectedFinancialServices(serviceSelection.value)
      }
    >
      <Select.HiddenSelect />
      <Select.Label srOnly>Filtrar por serviços</Select.Label>
      <Select.Control>
        <Select.Trigger {...inputFieldCss}>
          <Select.ValueText placeholder="Todos os serviços" />
        </Select.Trigger>
        <Select.IndicatorGroup>
          {isLoadingFinancialServiceOptions && (
            <Spinner size="xs" borderWidth="1.5px" color="fg.muted" />
          )}

          {!isLoadingFinancialServiceOptions && (
            <Select.ClearTrigger onClick={clearSelectedFinancialServices} />
          )}
          <Select.Indicator />
        </Select.IndicatorGroup>
      </Select.Control>
      <Portal>
        <Select.Positioner>
          <Select.Content css={contentCss}>
            <For each={financialServiceOptions.items}>
              {(serviceOption) => (
                <Select.Item
                  key={serviceOption.value}
                  item={serviceOption}
                  css={menuItemCss}
                >
                  {serviceOption.label}
                  <Select.ItemIndicator />
                </Select.Item>
              )}
            </For>
          </Select.Content>
        </Select.Positioner>
      </Portal>
    </Select.Root>
  )
}

export default FinancialServicesFilter
