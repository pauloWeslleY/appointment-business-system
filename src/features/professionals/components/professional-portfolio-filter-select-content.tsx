import { For, Portal, Select, useSelectContext } from '@chakra-ui/react'

import { contentCss } from '@/theme/styles/global-styles'

const ProfessionalPortfolioFilterSelectContent = () => {
  const { collection: professionalPortfolioFilterCollection } =
    useSelectContext()

  return (
    <Portal>
      <Select.Positioner>
        <Select.Content css={contentCss}>
          <For each={professionalPortfolioFilterCollection.items}>
            {(professionalPortfolioFilterItem) => (
              <Select.Item
                key={professionalPortfolioFilterCollection.getItemValue(
                  professionalPortfolioFilterItem,
                )}
                item={professionalPortfolioFilterItem}
                rounded="xl"
                cursor="pointer"
                _hover={{
                  bg: { base: 'gray.100', _dark: 'secondary.600' },
                }}
              >
                <Select.ItemText>
                  {professionalPortfolioFilterCollection.stringifyItem(
                    professionalPortfolioFilterItem,
                  )}
                </Select.ItemText>
                <Select.ItemIndicator />
              </Select.Item>
            )}
          </For>
        </Select.Content>
      </Select.Positioner>
    </Portal>
  )
}

export default ProfessionalPortfolioFilterSelectContent
