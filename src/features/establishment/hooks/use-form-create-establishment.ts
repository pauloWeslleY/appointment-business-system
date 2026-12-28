import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'

import { toaster } from '@/components/ui/toaster'
import { organizationProfileSummaryQueryOptions } from '@/features/organization-profile/queries/organization-profile-query-options'
import { createSlug } from '@/shared/utils/create-slug'

import { storageEstablishment } from '../helpers/storage-establishment'
import { establishmentMutationOptions } from '../queries/establishment.mutation-options'
import { CreateEstablishmentFormDataSchema } from '../schemas/establishment-form.schema'
import type { CreateEstablishmentFormData as CreateEstablishmentFormData } from '../types/establishment-form-data.type'
import { EstablishmentStaffingMode } from '../types/establishment-staffing-mode.type'
import { useEstablishmentStaffingModeSelection } from './use-establishment-staffing-mode-selection'
import { useStepCreateEstablishment } from './use-step-create-establishment'

export function useFormCreateEstablishment() {
  const { nextStepCreateEstablishment } = useStepCreateEstablishment()
  const { data: organizationProfile } = useQuery(
    organizationProfileSummaryQueryOptions(),
  )
  const {
    selectedEstablishmentStaffingMode: preselectedStaffingMode,
    hasSelectedEstablishmentStaffingMode: isStaffingModePreselected,
  } = useEstablishmentStaffingModeSelection()

  const formCreateEstablishment = useForm<CreateEstablishmentFormData>({
    resolver: zodResolver(CreateEstablishmentFormDataSchema),
    defaultValues: {
      websiteUrl: '',
      name: '',
      description: '',
      email: '',
      timezone: 'America/Sao_Paulo',
      phones: [
        {
          phone: '',
          type: 'telephone',
        },
      ],
      staffingMode: preselectedStaffingMode ?? EstablishmentStaffingMode.TEAM,
    },
  })

  const {
    mutate: createEstablishment,
    isPending: isPendingCreateEstablishment,
  } = useMutation(establishmentMutationOptions.create())

  function handleGenerateUrlCreateEstablishment() {
    const slugResult = createSlug(formCreateEstablishment.getValues('name'))

    if (!slugResult.success) {
      toaster.error({
        title: 'Digite o caminho da URL',
        description: slugResult.error,
      })
      formCreateEstablishment.setError('name', {
        type: 'manual',
        message: 'Preencha o nome para gerar a URL',
      })
      return
    }

    formCreateEstablishment.clearErrors('name')
    formCreateEstablishment.setValue('websiteUrl', slugResult.data)
  }

  const handleCreateEstablishment = (
    establishmentFormValues: CreateEstablishmentFormData,
  ) => {
    if (!organizationProfile) {
      toaster.error({ title: 'Dados do usuário inválidos' })
      return
    }

    createEstablishment(
      {
        name: establishmentFormValues.name,
        websiteUrl: establishmentFormValues.websiteUrl || null,
        description: establishmentFormValues.description,
        phones: establishmentFormValues.phones.map(
          (establishmentPhone) => establishmentPhone.phone,
        ),
        imageUrl: null,
        email: establishmentFormValues.email,
        timezone: establishmentFormValues.timezone,
        staffingMode:
          preselectedStaffingMode ?? establishmentFormValues.staffingMode,
      },
      {
        onSuccess: (establishment) => {
          formCreateEstablishment.reset()
          toaster.success({
            title: 'Estabelecimento cadastrado',
          })
          storageEstablishment.set({
            id: establishment.id,
            slug: establishment.slug,
            created: true,
          })

          nextStepCreateEstablishment()
        },
        onError: (createEstablishmentError) => {
          toaster.error({
            title:
              createEstablishmentError.message ||
              'Erro ao criar estabelecimento',
          })
        },
      },
    )
  }

  return {
    formCreateEstablishment,
    isStaffingModePreselected,
    isPendingCreateEstablishment,
    handleCreateEstablishment,
    handleGenerateUrlCreateEstablishment,
  }
}
