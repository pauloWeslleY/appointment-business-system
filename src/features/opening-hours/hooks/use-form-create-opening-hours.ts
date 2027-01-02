import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'

import { toaster } from '@/components/ui/toaster'
import { useAppSession } from '@/features/authentication/hooks/use-app-session'
import { weekDaysLabels } from '@/shared/utils/create-list-weekdays'

import { openingHoursMutationOptions } from '../queries/opening-hours.mutation-options'
import { openingHoursQueryKeys } from '../queries/opening-hours.query-key'
import { OpeningHoursFormDataSchema } from '../schemas/form-opening-hours.schema'
import type { OpeningHoursFormData } from '../types/opening-hours-form.type'
import type { EstablishmentOpeningHoursItemApiResponse } from '../types/opening-hours-response.api.type'

export function useFormCreateOpeningHours(
  establishmentId?: string,
  onSaved?: () => void,
) {
  const { data: session } = useAppSession()
  const queryClient = useQueryClient()

  const openingHoursEstablishment = queryClient.getQueryData<
    EstablishmentOpeningHoursItemApiResponse[]
  >(
    openingHoursQueryKeys.establishment(
      {
        userId: session?.user.id ?? '',
        organizationId: session?.session.activeOrganizationId ?? '',
      },
      establishmentId,
    ),
  )

  const formCreateOpeningHours = useForm<OpeningHoursFormData>({
    resolver: zodResolver(OpeningHoursFormDataSchema),
    defaultValues: {
      day: 0,
      open: '08:00',
      close: '17:00',
    },
  })

  const {
    mutate: createOpeningHours,
    error: createOpeningHoursError,
    isPending: isPendingCreateOpeningHours,
  } = useMutation(openingHoursMutationOptions.create())

  const listOpeningHoursEstablishment = [...(openingHoursEstablishment ?? [])]

  const validIdEstablishment = () => {
    if (!establishmentId) {
      toaster.error({
        title: 'Erro ao criar horário de funcionamento',
        description: 'ID do estabelecimento não fornecido',
      })

      return null
    }

    return establishmentId
  }

  const createOpeningHoursMutation = (
    establishmentId: string,
    data: OpeningHoursFormData,
  ) => {
    createOpeningHours(
      {
        ...data,
        establishmentId,
      },
      {
        onSuccess: () => {
          formCreateOpeningHours.reset(data)
          toaster.success({
            title: 'Horário de funcionamento criado com sucesso',
          })

          if (onSaved) {
            onSaved()
          }
        },
        onError: (error) => {
          toaster.error({
            title: 'Erro ao criar horário de funcionamento',
            description: error.message || 'Ocorreu um erro inesperado',
          })
        },
      },
    )
  }

  const handleCreateMultipleOpeningHours = formCreateOpeningHours.handleSubmit(
    (data) => {
      const establishmentIdValid = validIdEstablishment()
      if (!establishmentIdValid) {
        return
      }

      const weekDays = weekDaysLabels.map((_, day) => day)
      const listWeekDays = listOpeningHoursEstablishment.map(
        (dayItem) => dayItem.day,
      )

      const existingDays = weekDays.filter((day) => !listWeekDays.includes(day))

      for (const day of existingDays) {
        createOpeningHoursMutation(establishmentIdValid, {
          ...data,
          day,
        })
      }
    },
  )

  const handleCreateOpeningHours = (data: OpeningHoursFormData) => {
    const establishmentIdValid = validIdEstablishment()
    if (!establishmentIdValid) {
      return
    }

    createOpeningHoursMutation(establishmentIdValid, data)
  }

  return {
    formCreateOpeningHours,
    createOpeningHoursError,
    isPendingCreateOpeningHours,
    handleCreateOpeningHours,
    handleCreateMultipleOpeningHours,
  }
}
