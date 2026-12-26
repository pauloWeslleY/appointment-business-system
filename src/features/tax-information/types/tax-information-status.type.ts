export const LEGAL_ENTITY_STATUSES = {
  PENDING: 'pending',
  ACTIVE: 'active',
  SUSPENDED: 'suspended',
  INACTIVE: 'inactive',
} as const

export const TAX_INFORMATION_STATUSES = Object.values(LEGAL_ENTITY_STATUSES)

export type TaxInformationStatus = typeof TAX_INFORMATION_STATUSES

export type LegalEntityStatus =
  (typeof LEGAL_ENTITY_STATUSES)[keyof typeof LEGAL_ENTITY_STATUSES]

export type MapStatusLegalEntityType = LegalEntityStatus | 'unknown'
