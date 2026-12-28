import type { ColorPalette } from '@chakra-ui/react'

import type { StatusProps } from '@/components/ui/status'

export const EstablishmentOpeningFilter = {
  OPEN: 'true',
  CLOSED: 'false',
} as const

export const ALL_ESTABLISHMENT_OPENING_FILTER = ''

export const ESTABLISHMENT_OPENING_FILTERS = Object.values(
  EstablishmentOpeningFilter,
)

export type EstablishmentOpeningFilterType =
  (typeof EstablishmentOpeningFilter)[keyof typeof EstablishmentOpeningFilter]

export const mapColorEstablishmentOpeningFilter: Record<
  EstablishmentOpeningFilterType,
  ColorPalette
> = {
  [EstablishmentOpeningFilter.OPEN]: 'green',
  [EstablishmentOpeningFilter.CLOSED]: 'red',
}

export const mapColorEstablishmentOpeningStatus: Record<
  EstablishmentOpeningFilterType,
  StatusProps['value']
> = {
  [EstablishmentOpeningFilter.OPEN]: 'success',
  [EstablishmentOpeningFilter.CLOSED]: 'error',
}

export const mapLabelEstablishmentOpeningFilter: Record<
  EstablishmentOpeningFilterType,
  string
> = {
  [EstablishmentOpeningFilter.OPEN]: 'Aberto',
  [EstablishmentOpeningFilter.CLOSED]: 'Fechado',
}

export const isEstablishmentOpeningFilter = (
  opening: string,
): opening is EstablishmentOpeningFilterType =>
  ESTABLISHMENT_OPENING_FILTERS.some(
    (openingFilter) => openingFilter === opening,
  )

export const toEstablishmentOpeningFilter = (
  establishmentOpen: boolean,
): EstablishmentOpeningFilterType =>
  establishmentOpen
    ? EstablishmentOpeningFilter.OPEN
    : EstablishmentOpeningFilter.CLOSED
