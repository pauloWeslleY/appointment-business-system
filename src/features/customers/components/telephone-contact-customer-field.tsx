import { Flex, Icon, IconButton } from '@chakra-ui/react'
import { Phone, Smartphone, Trash2 } from 'lucide-react'
import { PatternFormat } from 'react-number-format'

import InputField from '@/components/input-field'
import { Field } from '@/components/ui/field'
import { Tooltip } from '@/components/ui/tooltip'

import { useFieldTelephoneContactCustomer } from '../hooks/use-telephone-contact-customer-field'

interface TelephoneContactCustomerFieldProps {
  index: number
  canRemove: boolean
  onRemove: () => void
}

const TelephoneContactCustomerField = ({
  index,
  canRemove,
  onRemove,
}: TelephoneContactCustomerFieldProps) => {
  const {
    phone,
    phoneState,
    phoneFieldFormats,
    isTelephoneSelected,
    isCellphoneSelected,
    handleSelectedTelephone,
    handleSelectedCellphone,
  } = useFieldTelephoneContactCustomer(index)

  return (
    <Flex wrap="wrap" gap="2" minW="0" maxW="full">
      <Field
        label={phoneFieldFormats.label}
        optionalText="*"
        invalid={!!phoneState.error}
        errorText={phoneState.error?.message}
      >
        <PatternFormat
          name={phone.name}
          onBlur={phone.onBlur}
          getInputRef={phone.ref}
          aria-label="Telefone do cliente"
          value={phone.value}
          onValueChange={(values) => phone.onChange(values.value)}
          format={phoneFieldFormats.mask}
          placeholder={phoneFieldFormats.placeholder}
          mask="_"
          customInput={InputField}
        />
      </Field>

      <Flex gap="2">
        {canRemove && (
          <Tooltip content="Remover telefone" showArrow>
            <IconButton
              type="button"
              aria-label="Remover telefone"
              alignSelf={{ base: 'center', xl: 'flex-start' }}
              size="xs"
              rounded="full"
              variant="ghost"
              colorPalette="red"
              onClick={() => onRemove()}
            >
              <Icon as={Trash2} boxSize="4" />
            </IconButton>
          </Tooltip>
        )}
        <Tooltip content="Telefone fixo" showArrow>
          <IconButton
            aria-label="Telefone fixo"
            type="button"
            alignSelf={{ base: 'center', xl: 'flex-start' }}
            size="xs"
            rounded="full"
            variant={isTelephoneSelected ? 'subtle' : 'ghost'}
            onClick={handleSelectedTelephone}
          >
            <Icon as={Phone} boxSize="4" />
          </IconButton>
        </Tooltip>
        <Tooltip content="Telefone celular" showArrow>
          <IconButton
            aria-label="Telefone celular"
            type="button"
            alignSelf={{ base: 'center', xl: 'flex-start' }}
            size="xs"
            rounded="full"
            variant={isCellphoneSelected ? 'subtle' : 'ghost'}
            onClick={handleSelectedCellphone}
          >
            <Icon as={Smartphone} boxSize="4" />
          </IconButton>
        </Tooltip>
      </Flex>
    </Flex>
  )
}

export default TelephoneContactCustomerField
