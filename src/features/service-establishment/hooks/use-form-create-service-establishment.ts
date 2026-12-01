import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import { useForm } from 'react-hook-form'

import { toaster } from '@/components/ui/toaster'
import { useAppSession } from '@/features/authentication/hooks/use-app-session'

import { convertDurationInMinutes } from '../helpers/service-duration-types'
import { serviceEstablishmentMutationOptions } from '../queries/service-establishment.mutation-options'
import { ServiceEstablishmentFormSchema } from '../schemas/service-establishment-form.schema'
import type {
  ServiceEstablishmentFormData,
  ServiceEstablishmentFormInput,
} from '../types/form-service-establishment.type'
import { ServiceDurationTypes } from '../types/services-duration.type'
import { createServiceEstablishmentSlug } from '../utils/slug-service-establishment'

const dashboardSlugRoute = getRouteApi('/_app/_authenticated/dashboard/$slug')

export function useFormCreateServiceEstablishment() {
  const { establishment, organizationProfile } =
    dashboardSlugRoute.useLoaderData()
  const { data: session } = useAppSession()
  const serviceMutationOptions = serviceEstablishmentMutationOptions.create()
  const {
    mutate: createServiceEstablishment,
    isPending: isPendingServiceEstablishment,
  } = useMutation({
    ...serviceMutationOptions,
    onSuccess: async (...args) => {
      await serviceMutationOptions.onSuccess?.(...args)
      toaster.success({ title: 'Serviço cadastrado com sucesso' })
    },
    onError: (error) => {
      toaster.error({
        title: 'Erro ao cadastrar serviço',
        description: error.message,
      })
    },
  })

  const formCreateServiceEstablishment = useForm<
    ServiceEstablishmentFormInput,
    unknown,
    ServiceEstablishmentFormData
  >({
    resolver: zodResolver(ServiceEstablishmentFormSchema),
    defaultValues: {
      name: '',
      description: '',
      categoryId: '',
      servicePriceInCents: 0,
      durationType: ServiceDurationTypes.UP_TO_ONE_HOUR,
      durationInHours: undefined,
      durationInMinutes: undefined,
      image: null,
    },
  })

  const onSubmitCreateServiceEstablishment = (
    data: ServiceEstablishmentFormData,
  ) => {
    if (
      session?.session.activeOrganizationId !==
      organizationProfile.organizationId
    ) {
      toaster.error({
        title: 'A organização foi alterada. Reabra o formulário.',
      })
      return
    }

    const calculatedDurationInMinutes = convertDurationInMinutes(
      data.durationType,
      data.durationInHours,
      data.durationInMinutes,
    )

    createServiceEstablishment(
      {
        name: data.name,
        description: data.description,
        categoryId: data.categoryId,
        image: data.image,
        durationInMinutes: calculatedDurationInMinutes,
        establishmentId: establishment.id,
        servicePriceInCents: Math.round(data.servicePriceInCents * 100),
        slug: createServiceEstablishmentSlug(data.name),
      },
      {
        onSuccess: () => formCreateServiceEstablishment.reset(),
      },
    )
  }

  return {
    isPendingServiceEstablishment,
    formCreateServiceEstablishment,
    onSubmitCreateServiceEstablishment,
  }
}
