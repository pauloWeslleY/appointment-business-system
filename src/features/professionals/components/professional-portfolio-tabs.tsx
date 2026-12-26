import { For, Icon, Tabs } from '@chakra-ui/react'

import { useProfessionalPortfolioTabs } from '../hooks/use-professional-portfolio-tabs'

const ProfessionalPortfolioTabs = () => {
  const {
    professionalPortfolioTab,
    professionalPortfolioTabItems,
    selectProfessionalPortfolioTab,
  } = useProfessionalPortfolioTabs()

  return (
    <Tabs.Root
      size="sm"
      value={professionalPortfolioTab}
      onValueChange={({ value }) => selectProfessionalPortfolioTab(value)}
    >
      <Tabs.List
        aria-label="Seções da carteira do profissional"
        flexWrap="wrap"
        borderColor={{ _light: 'gray.100', _dark: 'slate.900' }}
      >
        <For each={professionalPortfolioTabItems}>
          {(professionalPortfolioTabItem) => (
            <Tabs.Trigger
              key={professionalPortfolioTabItem.value}
              value={professionalPortfolioTabItem.value}
            >
              <Icon
                as={professionalPortfolioTabItem.icon}
                boxSize="4"
                color={{ _light: 'sea.700', _dark: 'sea.300' }}
                mr="2"
              />
              {professionalPortfolioTabItem.label}
            </Tabs.Trigger>
          )}
        </For>
      </Tabs.List>
    </Tabs.Root>
  )
}

export default ProfessionalPortfolioTabs
