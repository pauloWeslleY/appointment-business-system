import { type Control } from 'react-hook-form'

import type {
  ServiceEstablishmentFormData,
  ServiceEstablishmentFormInput,
} from './form-service-establishment.type'

export type ServiceEstablishmentFormControlType = Control<
  ServiceEstablishmentFormInput,
  unknown,
  ServiceEstablishmentFormData
>
