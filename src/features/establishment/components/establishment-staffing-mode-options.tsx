import { For, Icon, RadioCard, SimpleGrid } from '@chakra-ui/react'
import { UserRoundIcon, UsersRoundIcon } from 'lucide-react'

import { useEstablishmentStaffingModeSelection } from '../hooks/use-establishment-staffing-mode-selection'
import {
  EstablishmentStaffingMode,
  establishmentStaffingModeDescription,
  establishmentStaffingModeLabel,
} from '../types/establishment-staffing-mode.type'

const establishmentStaffingModeOptions = [
  {
    staffingMode: EstablishmentStaffingMode.SOLO,
    icon: UserRoundIcon,
  },
  {
    staffingMode: EstablishmentStaffingMode.TEAM,
    icon: UsersRoundIcon,
  },
]

interface EstablishmentStaffingModeOptionsProps {
  onSelected?: () => void
}

const EstablishmentStaffingModeOptions = ({
  onSelected,
}: EstablishmentStaffingModeOptionsProps) => {
  const { selectedEstablishmentStaffingMode, selectEstablishmentStaffingMode } =
    useEstablishmentStaffingModeSelection()

  return (
    <RadioCard.Root
      size="sm"
      variant="subtle"
      w="full"
      name="establishment-staffing-mode"
      value={selectedEstablishmentStaffingMode}
      onValueChange={({ value }) =>
        selectEstablishmentStaffingMode(value, onSelected)
      }
    >
      <SimpleGrid columns={{ base: 1, md: 2 }} gap="3">
        <For each={establishmentStaffingModeOptions}>
          {(establishmentStaffingModeOption) => (
            <RadioCard.Item
              key={establishmentStaffingModeOption.staffingMode}
              value={establishmentStaffingModeOption.staffingMode}
              rounded="xl"
              bg={{ _light: 'slate.100', _dark: 'slate.800' }}
              borderWidth="1px"
              borderColor={{ _light: 'slate.200', _dark: 'slate.700' }}
              _checked={{
                bg: { _light: 'sea.100', _dark: 'sea.800' },
                borderColor: { _light: 'sea.200', _dark: 'sea.700' },
              }}
            >
              <RadioCard.ItemHiddenInput />
              <RadioCard.ItemControl>
                <RadioCard.ItemContent gap="2">
                  <Icon
                    as={establishmentStaffingModeOption.icon}
                    boxSize="6"
                    color={{ _light: 'sea.700', _dark: 'sea.300' }}
                  />
                  <RadioCard.ItemText textStyle="md">
                    {
                      establishmentStaffingModeLabel[
                        establishmentStaffingModeOption.staffingMode
                      ]
                    }
                  </RadioCard.ItemText>
                  <RadioCard.ItemDescription>
                    {
                      establishmentStaffingModeDescription[
                        establishmentStaffingModeOption.staffingMode
                      ]
                    }
                  </RadioCard.ItemDescription>
                </RadioCard.ItemContent>
                <RadioCard.ItemIndicator />
              </RadioCard.ItemControl>
            </RadioCard.Item>
          )}
        </For>
      </SimpleGrid>
    </RadioCard.Root>
  )
}

export default EstablishmentStaffingModeOptions
