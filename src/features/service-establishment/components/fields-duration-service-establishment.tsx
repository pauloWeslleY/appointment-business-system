import { Flex, HStack, InputGroup, SimpleGrid, Text } from '@chakra-ui/react'
import { Controller } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'

import InputField from '@/components/input-field'
import { Field } from '@/components/ui/field'

import type { useFormFieldsServiceEstablishment } from '../hooks/use-form-fields-service-establishment'

type FieldsDurationServiceEstablishmentProps = ReturnType<
  typeof useFormFieldsServiceEstablishment
>

const FieldsDurationServiceEstablishment = ({
  hours,
  errors,
  minutes,
  control,
  durationText,
  isDurationTypeMinutes,
}: FieldsDurationServiceEstablishmentProps) => {
  return (
    <SimpleGrid columns={{ base: 1, lg: 2 }} gap="4">
      <HStack align="stretch">
        {isDurationTypeMinutes && (
          <Controller
            control={control}
            name="durationInHours"
            render={({ field }) => {
              return (
                <Field
                  required
                  label="Horas"
                  invalid={Boolean(errors.durationInHours)}
                  errorText={errors.durationInHours?.message}
                >
                  <InputGroup
                    endAddon={`${hours}h`}
                    endAddonProps={{
                      size: 'sm',
                      variant: 'subtle',
                      roundedTopRight: 'lg',
                      roundedBottomRight: 'lg',
                      bg: { _light: 'slate.200', _dark: 'slate.800' },
                    }}
                  >
                    <NumericFormat
                      name={field.name}
                      value={field.value ?? ''}
                      onBlur={field.onBlur}
                      onValueChange={(value) =>
                        field.onChange(value.floatValue)
                      }
                      decimalScale={0}
                      allowNegative={false}
                      allowLeadingZeros={false}
                      customInput={InputField}
                      suffix=" horas"
                      placeholder="Ex.: 2 horas"
                      inputMode="numeric"
                    />
                  </InputGroup>
                </Field>
              )
            }}
          />
        )}

        <Controller
          control={control}
          name="durationInMinutes"
          render={({ field }) => {
            return (
              <Field
                required
                label="Minutos"
                invalid={Boolean(errors.durationInMinutes)}
                errorText={errors.durationInMinutes?.message}
              >
                <InputGroup
                  endAddon={`${minutes}min`}
                  endAddonProps={{
                    size: 'sm',
                    variant: 'subtle',
                    roundedTopRight: 'lg',
                    roundedBottomRight: 'lg',
                    bg: { _light: 'slate.200', _dark: 'slate.800' },
                  }}
                >
                  <NumericFormat
                    name={field.name}
                    value={field.value ?? ''}
                    onBlur={field.onBlur}
                    onValueChange={(value) => field.onChange(value.floatValue)}
                    decimalScale={0}
                    allowNegative={false}
                    allowLeadingZeros={false}
                    customInput={InputField}
                    suffix=" min"
                    placeholder="Ex.: 30 min"
                    inputMode="numeric"
                  />
                </InputGroup>
              </Field>
            )
          }}
        />
      </HStack>

      <Flex pt="8" pl="4" h="fit">
        <Text color="gray.focusRing">Duração total: {durationText}</Text>
      </Flex>
    </SimpleGrid>
  )
}

export default FieldsDurationServiceEstablishment
