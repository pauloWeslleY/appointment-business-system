import type { ColorPalette } from '@chakra-ui/react'
import { z } from 'zod'

export const ProfessionalCustomerRelationship = {
  ALL: 'all',
  ATTENDED: 'attended',
  WITH_UPCOMING: 'with_upcoming',
  NEVER_ATTENDED: 'never_attended',
} as const

export const PROFESSIONAL_CUSTOMER_RELATIONSHIPS = Object.values(
  ProfessionalCustomerRelationship,
)

export const ProfessionalCustomerRelationshipSchema = z.enum(
  ProfessionalCustomerRelationship,
)

export type ProfessionalCustomerRelationshipType = z.infer<
  typeof ProfessionalCustomerRelationshipSchema
>

export const professionalCustomerRelationshipLabel: Record<
  ProfessionalCustomerRelationshipType,
  string
> = {
  [ProfessionalCustomerRelationship.ALL]: 'Todos',
  [ProfessionalCustomerRelationship.ATTENDED]: 'Atendidos',
  [ProfessionalCustomerRelationship.WITH_UPCOMING]: 'Com agendamento futuro',
  [ProfessionalCustomerRelationship.NEVER_ATTENDED]: 'Ainda não atendidos',
}

export const professionalCustomerRelationshipColorPalette: Record<
  ProfessionalCustomerRelationshipType,
  ColorPalette
> = {
  [ProfessionalCustomerRelationship.ALL]: 'gray',
  [ProfessionalCustomerRelationship.ATTENDED]: 'teal',
  [ProfessionalCustomerRelationship.WITH_UPCOMING]: 'purple',
  [ProfessionalCustomerRelationship.NEVER_ATTENDED]: 'yellow',
}
