import {
  type ServiceDurationType,
  ServiceDurationTypes,
} from '../types/services-duration.type'

export const serviceDurationTypeLabels: Record<ServiceDurationType, string> = {
  [ServiceDurationTypes.UP_TO_ONE_HOUR]: 'Até 1 hora',
  [ServiceDurationTypes.MORE_THAN_ONE_HOUR]: 'Mais de 1 hora',
} as const

export const serviceDurationTypeOptions: ServiceDurationType[] =
  Object.values(ServiceDurationTypes)

export const convertDurationInMinutes = (
  durationType: ServiceDurationType,
  durationInHours: number = 0,
  durationInMinutes: number = 0,
): number => {
  return durationType === ServiceDurationTypes.UP_TO_ONE_HOUR
    ? durationInMinutes
    : durationInHours * 60 + durationInMinutes
}
