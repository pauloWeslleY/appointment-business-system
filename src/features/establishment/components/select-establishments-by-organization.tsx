import { Portal, Select, Spinner } from '@chakra-ui/react'

import {
  contentCss,
  inputFieldCss,
  menuItemCss,
} from '@/theme/styles/global-styles'

import { useSelectEstablishmentsByOrganization } from '../hooks/use-select-establishments-by-organization'

interface SelectEstablishmentsByOrganizationProps {
  organizationId?: string
}

const SelectEstablishmentsByOrganization = ({
  organizationId,
}: SelectEstablishmentsByOrganizationProps) => {
  const {
    isLoadingEstablishments,
    errorEstablishments,
    selectedEstablishmentSlug,
    organizationEstablishmentOptions,
    selectOrganizationEstablishment,
  } = useSelectEstablishmentsByOrganization(organizationId)

  if (errorEstablishments) {
    return <div>Ocorreu um erro ao carregar os estabelecimentos.</div>
  }

  return (
    <Select.Root
      variant="subtle"
      size="xs"
      collection={organizationEstablishmentOptions}
      w={{ base: 'full', md: '250px' }}
      minW="0"
      maxW="full"
      value={[selectedEstablishmentSlug ?? '']}
      onValueChange={(establishmentSelection) =>
        selectOrganizationEstablishment(establishmentSelection.value)
      }
    >
      <Select.HiddenSelect />
      <Select.Control>
        <Select.Trigger {...inputFieldCss}>
          <Select.ValueText placeholder="Selecione o serviço" />
        </Select.Trigger>

        <Select.IndicatorGroup>
          {isLoadingEstablishments && (
            <Spinner size="xs" borderWidth="1.5px" color="fg.muted" />
          )}
          <Select.Indicator />
        </Select.IndicatorGroup>
      </Select.Control>
      <Portal>
        <Select.Positioner>
          <Select.Content css={contentCss}>
            {organizationEstablishmentOptions.items.map((establishment) => (
              <Select.Item
                key={establishment.id}
                item={establishment}
                {...menuItemCss}
              >
                <Select.ItemText>{establishment.name}</Select.ItemText>

                <Select.ItemIndicator />
              </Select.Item>
            ))}
          </Select.Content>
        </Select.Positioner>
      </Portal>
    </Select.Root>
  )
}

export default SelectEstablishmentsByOrganization
