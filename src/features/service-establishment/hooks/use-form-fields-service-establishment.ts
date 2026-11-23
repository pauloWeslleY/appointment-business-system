import { useMemo } from 'react'
import { useController, useFormContext, useWatch } from 'react-hook-form'

import { convertDurationInMinutes } from '../helpers/service-duration-types'
import type {
  ServiceEstablishmentFormData,
  ServiceEstablishmentFormInput,
} from '../types/form-service-establishment.type'
import {
  type ServiceDurationType,
  ServiceDurationTypes,
} from '../types/services-duration.type'
import { formatDurationService } from '../utils/formatted-duration-in-minutes-service'

export function useFormFieldsServiceEstablishment() {
  const {
    control,
    register,
    setValue,
    formState: { errors },
  } = useFormContext<
    ServiceEstablishmentFormInput,
    unknown,
    ServiceEstablishmentFormData
  >()

  const { field: fieldDurationType } = useController({
    name: 'durationType',
    control,
  })

  const [durationInHours, durationInMinutes] = useWatch({
    control,
    name: ['durationInHours', 'durationInMinutes'],
  })

  const isDurationTypeMinutes =
    fieldDurationType.value === ServiceDurationTypes.MORE_THAN_ONE_HOUR

  const { hours, minutes, durationText } = useMemo(() => {
    const calculatedDurationInMinutes = convertDurationInMinutes(
      fieldDurationType.value,
      durationInHours,
      durationInMinutes,
    )
    const { hours, minutes } = formatDurationService(
      calculatedDurationInMinutes,
    )
    const durationText = isDurationTypeMinutes
      ? `${hours}h ${minutes}min`
      : `${minutes}min`

    return {
      hours,
      minutes,
      durationText,
    }
  }, [
    fieldDurationType.value,
    durationInHours,
    durationInMinutes,
    isDurationTypeMinutes,
  ])

  function onChangeDurationTypeServiceEstablishment(value: string | null) {
    const selectedDurationType = value as ServiceDurationType | null
    fieldDurationType.onChange(selectedDurationType)

    if (
      !selectedDurationType ||
      selectedDurationType !== ServiceDurationTypes.UP_TO_ONE_HOUR
    ) {
      return
    }

    setValue('durationInHours', 0)
  }

  return {
    hours,
    minutes,
    errors,
    control,
    durationText,
    isDurationTypeMinutes,
    fieldDurationType,
    register,
    onChangeDurationTypeServiceEstablishment,
  }
}
