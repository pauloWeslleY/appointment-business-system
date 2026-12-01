import { z } from 'zod'

export const EstablishmentStaffingMode = {
  SOLO: 'solo',
  TEAM: 'team',
} as const

export const ESTABLISHMENT_STAFFING_MODES = Object.values(
  EstablishmentStaffingMode,
)

export const EstablishmentStaffingModeSchema = z.enum(EstablishmentStaffingMode)

export type EstablishmentStaffingModeType = z.infer<
  typeof EstablishmentStaffingModeSchema
>

export const establishmentStaffingModeLabel: Record<
  EstablishmentStaffingModeType,
  string
> = {
  [EstablishmentStaffingMode.SOLO]: 'Individual',
  [EstablishmentStaffingMode.TEAM]: 'Com equipe',
}

export const establishmentStaffingModeDescription: Record<
  EstablishmentStaffingModeType,
  string
> = {
  [EstablishmentStaffingMode.SOLO]:
    'Você atende sozinho. Seu usuário vira o profissional do estabelecimento e a agenda segue o horário de funcionamento.',
  [EstablishmentStaffingMode.TEAM]:
    'Vários profissionais atendem. Você cadastra a equipe, define os serviços de cada um e seus horários.',
}
