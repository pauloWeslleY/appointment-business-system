import { For, Portal, Select, Spinner } from '@chakra-ui/react'

import {
  contentCss,
  inputFieldCss,
  menuItemCss,
} from '@/theme/styles/global-styles'

import { useFinancialProfessionalsFilter } from '../hooks/use-financial-professionals-filter'

const FinancialProfessionalsFilter = () => {
  const {
    selectedProfessionalIds,
    financialProfessionalOptions,
    isProfessionalRankingAvailable,
    isLoadingFinancialProfessionalOptions,
    isFinancialProfessionalsFilterDisabled,
    changeSelectedFinancialProfessionals,
    clearSelectedFinancialProfessionals,
  } = useFinancialProfessionalsFilter()

  if (!isProfessionalRankingAvailable) {
    return null
  }

  return (
    <Select.Root
      multiple
      size="sm"
      variant="subtle"
      minW="0"
      maxW="full"
      w={{ base: 'full', md: '250px' }}
      collection={financialProfessionalOptions}
      disabled={isFinancialProfessionalsFilterDisabled}
      value={selectedProfessionalIds}
      onValueChange={(professionalSelection) =>
        changeSelectedFinancialProfessionals(professionalSelection.value)
      }
    >
      <Select.HiddenSelect />
      <Select.Label srOnly>Filtrar por profissionais</Select.Label>
      <Select.Control>
        <Select.Trigger {...inputFieldCss}>
          <Select.ValueText placeholder="Todos os profissionais" />
        </Select.Trigger>
        <Select.IndicatorGroup>
          {isLoadingFinancialProfessionalOptions && (
            <Spinner size="xs" borderWidth="1.5px" color="fg.muted" />
          )}

          {!isLoadingFinancialProfessionalOptions && (
            <Select.ClearTrigger
              onClick={clearSelectedFinancialProfessionals}
            />
          )}
          <Select.Indicator />
        </Select.IndicatorGroup>
      </Select.Control>
      <Portal>
        <Select.Positioner>
          <Select.Content css={contentCss}>
            <For each={financialProfessionalOptions.items}>
              {(professionalOption) => (
                <Select.Item
                  key={professionalOption.value}
                  item={professionalOption}
                  css={menuItemCss}
                >
                  {professionalOption.label}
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

export default FinancialProfessionalsFilter
