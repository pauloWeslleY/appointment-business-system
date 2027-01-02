import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { useEffect, useMemo } from 'react'
import { type DefaultValues, useForm, useWatch } from 'react-hook-form'

import { toaster } from '@/components/ui/toaster'
import { customerAreaUrl } from '@/shared/helpers/validate-urls'

import { establishmentMutationOptions } from '../queries/establishment.mutation-options'
import { establishmentAdminSlugQueryOptions } from '../queries/establishment.query-options'
import { UpdateEstablishmentFormDataSchema } from '../schemas/establishment-form.schema'
import type { UpdateEstablishmentFormData } from '../types/establishment-form-data.type'
import type { UpdateEstablishmentRequest } from '../types/update-establishment-request.type'
import { getEstablishmentWebsitePath } from '../utils/establishment-website'

export function useFormUpdateEstablishment(establishmentSlug: string) {
  const {
    data: establishment,
    error: establishmentDetailsError,
    isLoading: isLoadingEstablishment,
  } = useQuery(establishmentAdminSlugQueryOptions(establishmentSlug))
  const navigate = useNavigate()

  const establishmentFormDefaults = useMemo<
    DefaultValues<UpdateEstablishmentFormData>
  >(() => {
    const establishmentPhoneFields = establishment?.phones?.map<
      UpdateEstablishmentFormData['phones'][number]
    >((phone) => ({
      phone,
      type: phone.length === 10 ? 'telephone' : 'cellphone',
    }))

    return {
      websiteUrl: getEstablishmentWebsitePath(establishment?.websiteUrl),
      name: establishment?.name ?? '',
      email: establishment?.email ?? '',
      description: establishment?.description ?? '',
      timezone: establishment?.timezone ?? '',
      status: establishment?.status ? [establishment?.status] : [],
      phones: establishmentPhoneFields ?? [],
    }
  }, [establishment])

  const formUpdateEstablishment = useForm<UpdateEstablishmentFormData>({
    resolver: zodResolver(UpdateEstablishmentFormDataSchema),
    defaultValues: establishmentFormDefaults,
  })
  const establishmentWebsitePath = useWatch({
    control: formUpdateEstablishment.control,
    name: 'websiteUrl',
  })

  useEffect(() => {
    formUpdateEstablishment.reset(establishmentFormDefaults)
  }, [
    establishmentFormDefaults,
    formUpdateEstablishment,
    formUpdateEstablishment.reset,
  ])

  const {
    isDirty: isEstablishmentFormDirty,
    dirtyFields: changedEstablishmentFields,
  } = formUpdateEstablishment.formState

  const {
    mutate: updateEstablishment,
    isPending: isPendingUpdateEstablishment,
  } = useMutation({
    ...establishmentMutationOptions.update(),
    onSuccess: async (...updateEstablishmentSuccessParams) => {
      await establishmentMutationOptions
        .update()
        .onSuccess?.(...updateEstablishmentSuccessParams)
      toaster.success({
        title: 'Estabelecimento atualizado com sucesso',
      })
      navigate({ to: '/establishment' })
    },
    onError: (updateEstablishmentError) =>
      toaster.error({
        title: 'Erro ao atualizar estabelecimento',
        description: updateEstablishmentError.message || 'Erro desconhecido',
      }),
  })

  const copyEstablishmentWebsiteUrl = () => {
    if (establishmentWebsitePath) {
      const fullWebsiteUrl = customerAreaUrl(establishmentWebsitePath)
      navigator.clipboard.writeText(fullWebsiteUrl)

      toaster.success({
        title: 'URL copiada com sucesso',
      })
    } else {
      toaster.error({
        title: 'URL indisponível',
      })
    }
  }

  const fillWebsitePathFromEstablishmentSlug = () => {
    if (!establishment || establishment.slug.trim() === '') {
      formUpdateEstablishment.setError('websiteUrl', {
        type: 'manual',
        message: 'Slug do estabelecimento indisponível',
      })
      return
    }
    formUpdateEstablishment.setValue('websiteUrl', establishment.slug, {
      shouldDirty: true,
    })
  }

  const handleUpdateEstablishment = (
    establishmentFormValues: UpdateEstablishmentFormData,
  ) => {
    if (!establishment) {
      toaster.error({ title: 'Estabelecimento indisponível' })
      return
    }

    const hasEstablishmentChanges =
      isEstablishmentFormDirty &&
      Object.keys(changedEstablishmentFields).length > 0

    if (!hasEstablishmentChanges) {
      toaster.warning({
        title: 'Você não alterou o formulário',
      })
      return
    }

    const { name, email, description, timezone, status, websiteUrl, phones } =
      establishmentFormValues
    const selectedEstablishmentStatus = status[0]

    const establishmentChanges: UpdateEstablishmentRequest = {
      id: establishment.id,
      ...(changedEstablishmentFields.name && { name }),
      ...(changedEstablishmentFields.email && { email }),
      ...(changedEstablishmentFields.description && { description }),
      ...(changedEstablishmentFields.timezone && { timezone }),
      ...(changedEstablishmentFields.status &&
        selectedEstablishmentStatus && { status: selectedEstablishmentStatus }),
      ...(changedEstablishmentFields.websiteUrl && {
        websiteUrl: websiteUrl || null,
      }),
      ...(changedEstablishmentFields.phones && {
        phones: phones.map(({ phone }) => phone),
      }),
    }

    updateEstablishment(establishmentChanges)
  }

  return {
    establishmentDetailsError,
    isLoadingEstablishment,
    isPendingUpdateEstablishment,
    formUpdateEstablishment,
    handleUpdateEstablishment,
    copyEstablishmentWebsiteUrl,
    fillWebsitePathFromEstablishmentSlug,
  }
}
