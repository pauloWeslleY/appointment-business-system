import { For, Tabs } from '@chakra-ui/react'

import { useProfessionalCustomerRelationshipTabs } from '../hooks/use-professional-customer-relationship-tabs'

const ProfessionalCustomerRelationshipTabs = () => {
  const {
    professionalCustomerRelationship,
    professionalCustomerRelationshipItems,
    selectProfessionalCustomerRelationship,
  } = useProfessionalCustomerRelationshipTabs()

  return (
    <Tabs.Root
      size="sm"
      variant="subtle"
      colorPalette="secondary"
      value={professionalCustomerRelationship}
      onValueChange={({ value }) =>
        selectProfessionalCustomerRelationship(value)
      }
    >
      <Tabs.List
        aria-label="Relacionamento dos clientes com o profissional"
        flexWrap="wrap"
        gap="1"
      >
        <For each={professionalCustomerRelationshipItems}>
          {(professionalCustomerRelationshipItem) => (
            <Tabs.Trigger
              key={professionalCustomerRelationshipItem.value}
              value={professionalCustomerRelationshipItem.value}
              rounded="lg"
              colorPalette={professionalCustomerRelationshipItem.colorPalette}
              _selected={{
                shadow: 'sm',
                outlineWidth: '2px',
                outlineStyle: 'solid',
                outlineColor:
                  professionalCustomerRelationshipItem.selectedOutlineColor,
              }}
            >
              {professionalCustomerRelationshipItem.label}
            </Tabs.Trigger>
          )}
        </For>
      </Tabs.List>
    </Tabs.Root>
  )
}

export default ProfessionalCustomerRelationshipTabs
