import type { FinancialQueryScope } from '../types/financial-query-scope.type'

export const financialQueryKeys = {
  all: ['financial'] as const,

  scope: (financialQueryScope: FinancialQueryScope) =>
    [
      ...financialQueryKeys.all,
      financialQueryScope.userId,
      financialQueryScope.organizationId,
      financialQueryScope.financialQuery,
    ] as const,

  overview: (financialQueryScope: FinancialQueryScope) =>
    [...financialQueryKeys.scope(financialQueryScope), 'overview'] as const,

  revenueEvolution: (financialQueryScope: FinancialQueryScope) =>
    [
      ...financialQueryKeys.scope(financialQueryScope),
      'revenue-evolution',
    ] as const,

  revenueByService: (financialQueryScope: FinancialQueryScope) =>
    [
      ...financialQueryKeys.scope(financialQueryScope),
      'revenue-by-service',
    ] as const,

  revenueByProfessional: (financialQueryScope: FinancialQueryScope) =>
    [
      ...financialQueryKeys.scope(financialQueryScope),
      'revenue-by-professional',
    ] as const,
} as const
