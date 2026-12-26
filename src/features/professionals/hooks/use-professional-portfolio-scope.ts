import { getRouteApi } from '@tanstack/react-router'

import { useAppSession } from '@/features/authentication/hooks/use-app-session'

import type { ProfessionalPortfolioQueryScope } from '../types/professional-portfolio-api.type'

const establishmentDashboardRoute = getRouteApi(
  '/_app/_authenticated/dashboard/$slug',
)
const professionalPortfolioRoute = getRouteApi(
  '/_app/_authenticated/dashboard/$slug/professionals/_pages/$professionalId/',
)

export function useProfessionalPortfolioScope() {
  const { establishment } = establishmentDashboardRoute.useLoaderData()
  const professionalId = professionalPortfolioRoute.useParams({
    select: (params) => params.professionalId,
  })
  const { data: session } = useAppSession()

  const userId = session?.user.id
  const organizationId = session?.session.activeOrganizationId
  const establishmentTimezone = establishment.timezone
  const professionalPortfolioScope: ProfessionalPortfolioQueryScope = {
    userId,
    organizationId,
    establishmentId: establishment.id,
    professionalId,
  }
  const professionalPortfolioScopeKey = `${userId ?? ''}:${organizationId ?? ''}:${establishment.id}:${professionalId}`

  return {
    professionalPortfolioScope,
    professionalPortfolioScopeKey,
    establishmentTimezone,
  }
}
