import { For, RadioCard, SimpleGrid } from '@chakra-ui/react'
import { Controller, useFormContext } from 'react-hook-form'

import { Field } from '@/components/ui/field'

import type { CreateEstablishmentFormData } from '../types/establishment-form-data.type'
import {
  ESTABLISHMENT_STAFFING_MODES,
  establishmentStaffingModeDescription,
  establishmentStaffingModeLabel,
} from '../types/establishment-staffing-mode.type'

const EstablishmentStaffingModeField = () => {
  const {
    control,
    formState: { errors: createEstablishmentErrors },
  } = useFormContext<CreateEstablishmentFormData>()

  return (
    <Field
      label="Como o estabelecimento vai operar?"
      optionalText="*"
      gridColumn={{ base: 'span 1', md: '1 / -1' }}
      invalid={Boolean(createEstablishmentErrors.staffingMode)}
      errorText={createEstablishmentErrors.staffingMode?.message}
      helperText="Um estabelecimento individual pode passar a operar com equipe depois; o caminho inverso não é permitido."
    >
      <Controller
        control={control}
        name="staffingMode"
        render={({ field: staffingModeField }) => (
          <RadioCard.Root
            size="sm"
            variant="subtle"
            w="full"
            name={staffingModeField.name}
            value={staffingModeField.value}
            onValueChange={({ value }) => staffingModeField.onChange(value)}
          >
            <SimpleGrid columns={{ base: 1, md: 2 }} gap="3">
              <For each={ESTABLISHMENT_STAFFING_MODES}>
                {(staffingMode) => (
                  <RadioCard.Item
                    key={staffingMode}
                    value={staffingMode}
                    rounded="lg"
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
                      <RadioCard.ItemContent>
                        <RadioCard.ItemText>
                          {establishmentStaffingModeLabel[staffingMode]}
                        </RadioCard.ItemText>
                        <RadioCard.ItemDescription>
                          {establishmentStaffingModeDescription[staffingMode]}
                        </RadioCard.ItemDescription>
                      </RadioCard.ItemContent>
                      <RadioCard.ItemIndicator />
                    </RadioCard.ItemControl>
                  </RadioCard.Item>
                )}
              </For>
            </SimpleGrid>
          </RadioCard.Root>
        )}
      />
    </Field>
  )
}

export default EstablishmentStaffingModeField
