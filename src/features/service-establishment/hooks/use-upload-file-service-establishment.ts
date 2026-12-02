import type { FileUploadFileChangeDetails } from '@chakra-ui/react'
import { useMemo } from 'react'
import { useController, useFormContext } from 'react-hook-form'

import type { ServiceEstablishmentFormData } from '../types/form-service-establishment.type'

export function useUploadImageServiceEstablishment() {
  const {
    control,
    formState: { errors },
  } = useFormContext<ServiceEstablishmentFormData>()

  const { field: fieldServiceImage } = useController({
    name: 'image',
    control,
  })

  const acceptedServiceImages = useMemo(
    () => (fieldServiceImage.value ? [fieldServiceImage.value] : []),
    [fieldServiceImage.value],
  )

  const changeServiceImage = ({
    acceptedFiles,
  }: FileUploadFileChangeDetails) => {
    const [selectedServiceImage] = acceptedFiles
    fieldServiceImage.onChange(selectedServiceImage ?? null)
  }

  return {
    errors,
    acceptedServiceImages,
    changeServiceImage,
  }
}
