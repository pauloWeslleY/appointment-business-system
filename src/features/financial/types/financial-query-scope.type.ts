import type { FinancialQueryApiRequest } from './financial-api.type'

export interface FinancialQueryScope {
  userId?: string
  organizationId?: string | null
  financialQuery: FinancialQueryApiRequest
}
