import {
  ALL_ESTABLISHMENT_OPENING_FILTER,
  EstablishmentOpeningFilter,
} from '../types/establishment-opening-filter.type'

export const loadRadioOpeningEstablishment = [
  {
    label: 'Todos',
    value: ALL_ESTABLISHMENT_OPENING_FILTER,
  },
  {
    label: 'Aberto',
    value: EstablishmentOpeningFilter.OPEN,
  },
  {
    label: 'Fechado',
    value: EstablishmentOpeningFilter.CLOSED,
  },
]
