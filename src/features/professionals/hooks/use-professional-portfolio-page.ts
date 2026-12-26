import { useProfessionalPortfolioScope } from './use-professional-portfolio-scope'
import { useProfessionalPortfolioTab } from './use-professional-portfolio-tab'

export function useProfessionalPortfolioPage() {
  const { professionalPortfolioScopeKey } = useProfessionalPortfolioScope()
  const { professionalPortfolioTab, isProfessionalCustomersTab } =
    useProfessionalPortfolioTab()

  return {
    professionalPortfolioScopeKey,
    professionalPortfolioTab,
    isProfessionalCustomersTab,
  }
}
