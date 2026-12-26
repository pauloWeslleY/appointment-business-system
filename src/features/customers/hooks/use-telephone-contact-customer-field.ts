import { useMemo } from 'react'
import { useController, useFormContext } from 'react-hook-form'

import { FormatMask } from '@/shared/utils/formatted-mask'

import type { CustomerFormData } from '../types/customer-form-data.type'

interface PhoneFormatsProps {
  label: string
  mask: string
  placeholder: string
}

export function useFieldTelephoneContactCustomer(index: number) {
  const form = useFormContext<CustomerFormData>()

  const { field: phone, fieldState: phoneState } = useController({
    control: form.control,
    name: `phones.${index}.phone`,
    defaultValue: '',
  })

  const { field: phoneType } = useController({
    control: form.control,
    name: `phones.${index}.type`,
    defaultValue: 'telephone',
  })

  const phoneFieldFormats = useMemo<PhoneFormatsProps>(() => {
    const phoneFormats: Record<
      CustomerFormData['phones'][number]['type'],
      PhoneFormatsProps
    > = {
      telephone: {
        label: 'Telefone',
        mask: FormatMask.TELEPHONE,
        placeholder: '(00) 0000-0000',
      },
      cellphone: {
        label: 'Celular',
        mask: FormatMask.CELLPHONE,
        placeholder: '(00) 00000-0000',
      },
    }

    return phoneFormats[phoneType.value]
  }, [phoneType.value])

  const isTelephoneSelected = phoneType.value === 'telephone'
  const isCellphoneSelected = phoneType.value === 'cellphone'

  const handleSelectedTelephone = () => phoneType.onChange('telephone')
  const handleSelectedCellphone = () => phoneType.onChange('cellphone')

  return {
    phone,
    phoneState,
    phoneFieldFormats,
    isTelephoneSelected,
    isCellphoneSelected,
    handleSelectedTelephone,
    handleSelectedCellphone,
  }
}
