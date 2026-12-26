import { For, Grid, GridItem, HStack, RadioCard } from '@chakra-ui/react'
import { Controller } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'

import InputField from '@/components/input-field'
import { Field } from '@/components/ui/field'

import {
  serviceDurationTypeLabels,
  serviceDurationTypeOptions,
} from '../helpers/service-duration-types'
import { useFormFieldsServiceEstablishment } from '../hooks/use-form-fields-service-establishment'
import FieldServiceCategory from './field-service-category'
import FieldsDurationServiceEstablishment from './fields-duration-service-establishment'

const FieldsServiceEstablishment = () => {
  const formFields = useFormFieldsServiceEstablishment()

  return (
    <Grid
      templateColumns={{
        base: '1fr',
        md: 'repeat(3, 1fr)',
      }}
      gap="4"
      h="fit"
    >
      <GridItem colSpan={1} asChild>
        <Field
          required
          label="Nome"
          invalid={Boolean(formFields.errors.name)}
          errorText={formFields.errors.name?.message}
        >
          <InputField
            {...formFields.register('name')}
            placeholder="Ex.: Corte de cabelo"
          />
        </Field>
      </GridItem>

      <Controller
        control={formFields.control}
        name="servicePriceInCents"
        render={({ field }) => (
          <Field
            required
            label="Preço"
            invalid={Boolean(formFields.errors.servicePriceInCents)}
            errorText={formFields.errors.servicePriceInCents?.message}
          >
            <NumericFormat
              name={field.name}
              value={field.value}
              onBlur={field.onBlur}
              onValueChange={(value) => field.onChange(value.floatValue ?? 0)}
              decimalScale={2}
              fixedDecimalScale
              decimalSeparator=","
              allowNegative={false}
              allowLeadingZeros={false}
              thousandSeparator="."
              customInput={InputField}
              prefix="R$ "
              placeholder="R$ 0,00"
            />
          </Field>
        )}
      />

      <FieldServiceCategory />

      <GridItem gridColumn="1 / -1" spaceY="4">
        <Field
          required
          label="Duração de atendimento"
          invalid={Boolean(formFields.errors.durationType)}
          errorText={formFields.errors.durationType?.message}
        >
          <RadioCard.Root
            size="sm"
            variant="subtle"
            value={formFields.fieldDurationType.value}
            w={{ base: 'full', lg: 'md' }}
            onValueChange={({ value }) =>
              formFields.onChangeDurationTypeServiceEstablishment(value)
            }
          >
            <HStack align="stretch">
              <For each={serviceDurationTypeOptions}>
                {(item) => (
                  <RadioCard.Item
                    key={item}
                    value={item}
                    rounded="lg"
                    bg={{ _light: 'slate.100', _dark: 'slate.800' }}
                    borderWidth="1px"
                    borderColor={{ _light: 'slate.200', _dark: 'slate.700' }}
                    _checked={{
                      bg: { _light: 'sea.100', _dark: 'sea.800' },
                      borderWidth: '1px',
                      borderColor: { _light: 'sea.200', _dark: 'sea.700' },
                    }}
                  >
                    <RadioCard.ItemHiddenInput />
                    <RadioCard.ItemControl>
                      <RadioCard.ItemText>
                        {serviceDurationTypeLabels[item]}
                      </RadioCard.ItemText>

                      <RadioCard.ItemIndicator
                        bg={{
                          _light: 'sea.100',
                          _dark: 'sea.800',
                        }}
                        borderWidth="1px"
                        borderColor={{
                          _light: 'sea.200',
                          _dark: 'sea.700',
                        }}
                      />
                    </RadioCard.ItemControl>
                  </RadioCard.Item>
                )}
              </For>
            </HStack>
          </RadioCard.Root>
        </Field>

        <FieldsDurationServiceEstablishment {...formFields} />
      </GridItem>

      <GridItem asChild gridColumn="1 / -1">
        <Field
          required
          label="Descrição"
          invalid={Boolean(formFields.errors.description)}
          errorText={formFields.errors.description?.message}
        >
          <InputField
            {...formFields.register('description')}
            placeholder="Ex.: Serviço de corte de cabelo"
          />
        </Field>
      </GridItem>
    </Grid>
  )
}

export default FieldsServiceEstablishment
