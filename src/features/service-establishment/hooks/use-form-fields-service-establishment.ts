import { useCallback, useMemo } from 'react'
import { useController, useFormContext, useWatch } from 'react-hook-form'

import { MAX_MINUTES_UP_TO_ONE_HOUR } from '../constants/max-minutes-to-one-hours'
import { convertDurationInMinutes } from '../helpers/service-duration-types'
import type { ServiceEstablishmentFormData } from '../types/form-service-establishment.type'
import {
  type ServiceDurationType,
  ServiceDurationTypes,
} from '../types/services-duration.type'
import {
  formatDurationService,
  formattedDurationInMinutesService,
} from '../utils/formatted-duration-in-minutes-service'

export function useFormFieldsServiceEstablishment() {
  const {
    control,
    register,
    setValue,
    formState: { errors },
  } = useFormContext<ServiceEstablishmentFormData>()

  const { field: fieldDurationType } = useController({
    name: 'durationType',
    control,
  })

  const { field: fieldDurationInMinutes } = useController({
    name: 'durationInMinutes',
    control,
  })

  const durationInHours = useWatch({ control, name: 'durationInHours' })

  const isMoreThanOneHourDuration =
    fieldDurationType.value === ServiceDurationTypes.MORE_THAN_ONE_HOUR

  const calculatedDurationService = useCallback(
    (minutes?: number) => {
      const calculatedDurationInMinutes = convertDurationInMinutes(
        fieldDurationType.value,
        durationInHours,
        minutes ?? fieldDurationInMinutes.value,
      )
      const durationService = formatDurationService(calculatedDurationInMinutes)

      return {
        ...durationService,
        calculatedDurationInMinutes,
      }
    },
    [fieldDurationType.value, durationInHours, fieldDurationInMinutes.value],
  )

  const { hours, minutes, durationText } = useMemo(() => {
    const {
      hours,
      minutes: calculatedMinutes,
      calculatedDurationInMinutes,
    } = calculatedDurationService(fieldDurationInMinutes.value)

    const minutes = isMoreThanOneHourDuration
      ? calculatedMinutes
      : (fieldDurationInMinutes.value ?? 0)

    const durationText = formattedDurationInMinutesService(
      calculatedDurationInMinutes,
    )

    return {
      hours,
      minutes,
      durationText,
    }
  }, [
    calculatedDurationService,
    fieldDurationInMinutes.value,
    isMoreThanOneHourDuration,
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

  function onChangeDurationInMinutesServiceEstablishment(
    durationInMinutes: number,
  ) {
    if (durationInMinutes > MAX_MINUTES_UP_TO_ONE_HOUR) {
      const { hours, minutes } = calculatedDurationService(durationInMinutes)
      setValue('durationType', ServiceDurationTypes.MORE_THAN_ONE_HOUR)
      setValue('durationInHours', hours)
      fieldDurationInMinutes.onChange(minutes)
      return
    }

    fieldDurationInMinutes.onChange(durationInMinutes)
  }

  return {
    hours,
    minutes,
    errors,
    control,
    durationText,
    isMoreThanOneHourDuration,
    fieldDurationType,
    fieldDurationInMinutes,
    register,
    onChangeDurationTypeServiceEstablishment,
    onChangeDurationInMinutesServiceEstablishment,
  }
}
