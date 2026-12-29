import { Fieldset, Switch } from '@chakra-ui/react'
import { Controller, useFormContext } from 'react-hook-form'

import { cardSectionCss } from '@/theme/styles/global-styles'

import type { EstablishmentLinksForm } from '../types/establishment-links-form.type'

const EstablishmentCustomerCancellationField = () => {
  const { control } = useFormContext<EstablishmentLinksForm>()

  return (
    <Fieldset.Root css={cardSectionCss} borderWidth="1px" shadow="none">
      <Fieldset.Legend fontSize="lg">Cancelamento pelo cliente</Fieldset.Legend>
      <Fieldset.HelperText mt="0">
        Com a opção ligada, o cliente cancela pelo site até 72 horas antes do
        horário marcado. Desligada, ele cancela a qualquer momento. Sua equipe
        sempre pode cancelar pelo painel.
      </Fieldset.HelperText>

      <Fieldset.Content>
        <Controller
          control={control}
          name="limitsCustomerCancellation"
          render={({ field: limitsCustomerCancellationField }) => (
            <Switch.Root
              checked={limitsCustomerCancellationField.value}
              onCheckedChange={(switchCheckedDetails) =>
                limitsCustomerCancellationField.onChange(
                  switchCheckedDetails.checked,
                )
              }
              colorPalette="brand"
            >
              <Switch.HiddenInput
                name={limitsCustomerCancellationField.name}
                onBlur={limitsCustomerCancellationField.onBlur}
                ref={limitsCustomerCancellationField.ref}
              />
              <Switch.Control>
                <Switch.Thumb />
              </Switch.Control>
              <Switch.Label>
                Limitar o cancelamento a 72 horas antes do horário
              </Switch.Label>
            </Switch.Root>
          )}
        />
      </Fieldset.Content>
    </Fieldset.Root>
  )
}

export default EstablishmentCustomerCancellationField
