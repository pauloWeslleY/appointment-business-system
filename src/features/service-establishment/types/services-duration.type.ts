export const ServiceDurationTypes = {
  UP_TO_ONE_HOUR: 'UP_TO_ONE_HOUR',
  MORE_THAN_ONE_HOUR: 'MORE_THAN_ONE_HOUR',
} as const

export type ServiceDurationType =
  (typeof ServiceDurationTypes)[keyof typeof ServiceDurationTypes]
