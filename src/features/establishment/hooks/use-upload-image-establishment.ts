import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'

import { toaster } from '@/components/ui/toaster'

import { establishmentMutationOptions } from '../queries/establishment.mutation-options'
import { establishmentQueryKeys } from '../queries/establishment.query-key'
import { UploadImageEstablishmentSchema } from '../schemas/upload-image-establishment.schema'
import type { EstablishmentSlugApiResponse } from '../types/get-establishment-api.response.type'
import type { UploadImageEstablishmentForm } from '../types/upload-image-establishment.type'

export function useUploadImageEstablishment(establishmentSlug: string) {
  const queryClient = useQueryClient()
  const establishment = queryClient.getQueryData<EstablishmentSlugApiResponse>(
    establishmentQueryKeys.adminSlug(establishmentSlug),
  )

  const {
    control: establishmentImageFormControl,
    reset: resetEstablishmentImageForm,
    handleSubmit: handleEstablishmentImageSubmit,
    formState: { errors: establishmentImageFormErrors },
  } = useForm<UploadImageEstablishmentForm>({
    resolver: zodResolver(UploadImageEstablishmentSchema),
    defaultValues: {
      file: undefined,
    },
  })

  const {
    mutate: uploadImageEstablishment,
    isPending: isPendingUploadImageEstablishment,
  } = useMutation({
    ...establishmentMutationOptions.uploadImage(),
    onSuccess: async (...uploadEstablishmentImageSuccessParams) => {
      await establishmentMutationOptions
        .uploadImage()
        .onSuccess?.(...uploadEstablishmentImageSuccessParams)
      resetEstablishmentImageForm()
      toaster.success({ title: 'Imagem enviada com sucesso!' })
    },
    onError: (uploadEstablishmentImageError) => {
      toaster.error({
        title: 'Falha ao enviar imagem!',
        description:
          uploadEstablishmentImageError.message ||
          'Ocorreu um erro ao enviar a imagem.',
      })
    },
  })

  const onSubmitUploadImageEstablishment = (
    establishmentImageFormValues: UploadImageEstablishmentForm,
  ) => {
    if (!establishment) {
      toaster.error({
        title: 'Estabelecimento não encontrado!',
        description: 'Ocorreu um erro ao enviar a imagem.',
      })

      return
    }

    uploadImageEstablishment({
      id: establishment.id,
      image: establishmentImageFormValues.file,
    })
  }

  return {
    establishmentImageFormErrors,
    establishmentImageFormControl,
    establishment,
    handleEstablishmentImageSubmit,
    onSubmitUploadImageEstablishment,
    isPendingUploadImageEstablishment,
  }
}
