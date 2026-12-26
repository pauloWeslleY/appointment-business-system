import { BookUser, History, type LucideIcon } from 'lucide-react'
import { z } from 'zod'

export const ProfessionalPortfolioTab = {
  CUSTOMERS: 'customers',
  APPOINTMENTS: 'appointments',
} as const

export const ProfessionalPortfolioTabSchema = z.enum(ProfessionalPortfolioTab)

export type ProfessionalPortfolioTabType = z.infer<
  typeof ProfessionalPortfolioTabSchema
>

export const professionalPortfolioTabLabel: Record<
  ProfessionalPortfolioTabType,
  string
> = {
  [ProfessionalPortfolioTab.CUSTOMERS]: 'Carteira de clientes',
  [ProfessionalPortfolioTab.APPOINTMENTS]: 'Histórico de agendamentos',
}

export const professionalPortfolioTabIcon: Record<
  ProfessionalPortfolioTabType,
  LucideIcon
> = {
  [ProfessionalPortfolioTab.CUSTOMERS]: BookUser,
  [ProfessionalPortfolioTab.APPOINTMENTS]: History,
}
