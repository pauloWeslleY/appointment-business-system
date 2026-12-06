import { type ColorPalette, createListCollection } from '@chakra-ui/react'

import type {
  LegalEntityStatus,
  MapStatusLegalEntityType,
} from '../types/tax-information-status.type'
import {
  LEGAL_ENTITY_STATUSES,
  TAX_INFORMATION_STATUSES,
} from '../types/tax-information-status.type'

interface MapStatusLegalEntityProps {
  label: string
  color: ColorPalette
}

export const mapColorsStatusLegalEntity: Record<
  MapStatusLegalEntityType,
  ColorPalette
> = {
  [LEGAL_ENTITY_STATUSES.PENDING]: 'yellow',
  [LEGAL_ENTITY_STATUSES.ACTIVE]: 'green',
  [LEGAL_ENTITY_STATUSES.SUSPENDED]: 'orange',
  [LEGAL_ENTITY_STATUSES.INACTIVE]: 'red',
  unknown: 'gray',
}

export const mapLabelsStatusLegalEntity: Record<
  MapStatusLegalEntityType,
  string
> = {
  [LEGAL_ENTITY_STATUSES.PENDING]: 'Pendente',
  [LEGAL_ENTITY_STATUSES.ACTIVE]: 'Ativo',
  [LEGAL_ENTITY_STATUSES.SUSPENDED]: 'Suspenso',
  [LEGAL_ENTITY_STATUSES.INACTIVE]: 'Inativo',
  unknown: 'Desconhecido',
}

export const mapStatusLegalEntity = (
  status?: LegalEntityStatus,
): MapStatusLegalEntityProps => {
  const statusKey: MapStatusLegalEntityType = status ?? 'unknown'
  const color = mapColorsStatusLegalEntity[statusKey]
  const label = mapLabelsStatusLegalEntity[statusKey]

  const map: Record<MapStatusLegalEntityType, MapStatusLegalEntityProps> = {
    [LEGAL_ENTITY_STATUSES.PENDING]: { label, color },
    [LEGAL_ENTITY_STATUSES.ACTIVE]: { label, color },
    [LEGAL_ENTITY_STATUSES.SUSPENDED]: { label, color },
    [LEGAL_ENTITY_STATUSES.INACTIVE]: { label, color },
    unknown: { label, color },
  }

  return map[statusKey]
}

export const collectionStatusTaxInformation = createListCollection({
  items: TAX_INFORMATION_STATUSES.map((status) => ({
    value: status,
    label: mapLabelsStatusLegalEntity[status],
  })),
})
