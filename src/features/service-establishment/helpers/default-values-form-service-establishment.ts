import type { DefaultValues } from 'react-hook-form'

import { convertCentsToCurrency } from '@/shared/utils/formatted-price'

import type { ServiceEstablishmentFormInput } from '../types/form-service-establishment.type'
import type { ServiceEstablishmentDetailsApiResponse } from '../types/service-establishment-details-api-response'
import {
  type ServiceDurationType,
  ServiceDurationTypes,
} from '../types/services-duration.type'

interface DurationInServiceProps {
  durationType: ServiceDurationType
  durationInHours: number
  durationInMinutes: number | undefined
}

export const defaultValuesFormServiceEstablishment = (
  serviceEstablishment?: ServiceEstablishmentDetailsApiResponse,
  durationInService?: DurationInServiceProps,
): DefaultValues<ServiceEstablishmentFormInput> => ({
  name: serviceEstablishment?.name ?? '',
  description: serviceEstablishment?.description ?? '',
  categoryId: serviceEstablishment?.category.id ?? '',
  servicePriceInCents: convertCentsToCurrency(
    serviceEstablishment?.servicePriceInCents,
  ),
  durationType:
    durationInService?.durationType ?? ServiceDurationTypes.UP_TO_ONE_HOUR,
  durationInHours: durationInService?.durationInHours ?? 0,
  durationInMinutes: durationInService?.durationInMinutes ?? 0,
  image: null,
})
