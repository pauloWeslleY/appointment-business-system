import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { getRouteApi, useRouter } from '@tanstack/react-router'
import { useEffect, useMemo } from 'react'
import { type DefaultValues, useForm } from 'react-hook-form'

import { toaster } from '@/components/ui/toaster'
import { useAppSession } from '@/features/authentication/hooks/use-app-session'
import { convertCurrencyToCents } from '@/shared/utils/formatted-price'

import { defaultValuesFormServiceEstablishment } from '../helpers/default-values-form-service-establishment'
import { convertDurationInMinutes } from '../helpers/service-duration-types'
import { serviceEstablishmentMutationOptions } from '../queries/service-establishment.mutation-options'
import { ServiceEstablishmentFormSchema } from '../schemas/service-establishment-form.schema'
import type { ServiceEstablishmentFormData } from '../types/form-service-establishment.type'
import type { ServiceEstablishmentDetailsApiResponse } from '../types/service-establishment-details-api-response'
import { ServiceDurationTypes } from '../types/services-duration.type'
import { formatDurationService } from '../utils/formatted-duration-in-minutes-service'
import { createServiceEstablishmentSlug } from '../utils/slug-service-establishment'

const dashboardSlugRoute = getRouteApi('/_app/_authenticated/dashboard/$slug')

export function useFormUpdateServiceEstablishment(
  serviceEstablishment: ServiceEstablishmentDetailsApiResponse,
) {
  const { data: session } = useAppSession()
  const { establishment, organizationProfile } =
    dashboardSlugRoute.useLoaderData()
  const navigate = dashboardSlugRoute.useNavigate()
  const router = useRouter()
  const updateServicemutationOptions =
    serviceEstablishmentMutationOptions.update()

  const {
    mutate: updateServiceEstablishment,
    isPending: isPendingServiceEstablishment,
  } = useMutation({
    ...updateServicemutationOptions,
    onSuccess: async (...args) => {
      await updateServicemutationOptions.onSuccess?.(...args)
      await router.invalidate()
      toaster.success({ title: 'Serviço atualizado com sucesso' })
      navigate({
        to: '/dashboard/$slug/services',
        params: { slug: establishment.slug },
      })
    },
    onError: (error) => {
      toaster.error({
        title: 'Erro ao atualizar serviço',
        description: error.message,
      })
    },
  })

  const formDefaultValuesUpdateServiceEstablishment = useMemo<
    DefaultValues<ServiceEstablishmentFormData>
  >(() => {
    const { hours, minutes } = formatDurationService(
      serviceEstablishment.durationInMinutes ?? 0,
    )
    const isDurationMoreThanOneHour = hours > 0

    return defaultValuesFormServiceEstablishment(serviceEstablishment, {
      durationType: isDurationMoreThanOneHour
        ? ServiceDurationTypes.MORE_THAN_ONE_HOUR
        : ServiceDurationTypes.UP_TO_ONE_HOUR,
      durationInHours: hours,
      durationInMinutes: minutes,
    })
  }, [serviceEstablishment])

  const formUpdateServiceEstablishment = useForm<ServiceEstablishmentFormData>({
    resolver: zodResolver(ServiceEstablishmentFormSchema),
    defaultValues: formDefaultValuesUpdateServiceEstablishment,
  })

  useEffect(
    () =>
      formUpdateServiceEstablishment.reset(
        formDefaultValuesUpdateServiceEstablishment,
      ),
    [
      formDefaultValuesUpdateServiceEstablishment,
      formUpdateServiceEstablishment,
    ],
  )

  const { isDirty } = formUpdateServiceEstablishment.formState

  const resetInputUploadFile = () => {
    formUpdateServiceEstablishment.setValue('image', null)
    formUpdateServiceEstablishment.clearErrors('image')
  }

  const onSubmitUpdateServiceEstablishment = (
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
    if (!isDirty) {
      toaster.error({ title: 'Nenhuma alteração detectada' })
      return
    }

    const slugUpdateServiceEstablishment =
      serviceEstablishment.slug ?? createServiceEstablishmentSlug(data.name)

    const calculatedDurationInMinutes = convertDurationInMinutes(
      data.durationType,
      data.durationInHours,
      data.durationInMinutes,
    )

    updateServiceEstablishment(
      {
        name: data.name,
        image: data.image,
        description: data.description,
        categoryId: data.categoryId,
        establishmentId: establishment.id,
        serviceEstablishmentId: serviceEstablishment.id,
        imageUrl: serviceEstablishment.imageUrl,
        slug: slugUpdateServiceEstablishment,
        servicePriceInCents: convertCurrencyToCents(data.servicePriceInCents),
        durationInMinutes: calculatedDurationInMinutes,
      },
      {
        onSuccess: () => {
          formUpdateServiceEstablishment.reset({ ...data, image: null })
          resetInputUploadFile()
        },
      },
    )
  }

  return {
    formUpdateServiceEstablishment,
    isPendingServiceEstablishment,
    onSubmitUpdateServiceEstablishment,
  }
}
