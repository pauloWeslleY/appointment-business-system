import {
  ProfessionalPortfolioTab,
  professionalPortfolioTabIcon,
  professionalPortfolioTabLabel,
  ProfessionalPortfolioTabSchema,
  type ProfessionalPortfolioTabType,
} from '../types/professional-portfolio-tab.type'
import { useProfessionalMetrics } from './use-professional-metrics'
import { useProfessionalPortfolioTab } from './use-professional-portfolio-tab'

export function useProfessionalPortfolioTabs() {
  const {
    canReadProfessionalCustomers,
    professionalPortfolioTab,
    changeProfessionalPortfolioTab,
  } = useProfessionalPortfolioTab()
  const { professionalMetrics } = useProfessionalMetrics()

  const professionalPortfolioTabCounts: Record<
    ProfessionalPortfolioTabType,
    number | undefined
  > = {
    [ProfessionalPortfolioTab.CUSTOMERS]:
      professionalMetrics?.portfolioCustomers,
    [ProfessionalPortfolioTab.APPOINTMENTS]:
      professionalMetrics?.totalAppointments,
  }

  const availableProfessionalPortfolioTabs = canReadProfessionalCustomers
    ? Object.values(ProfessionalPortfolioTab)
    : [ProfessionalPortfolioTab.APPOINTMENTS]

  const professionalPortfolioTabItems = availableProfessionalPortfolioTabs.map(
    (professionalPortfolioTabOption) => {
      const professionalPortfolioTabCount =
        professionalPortfolioTabCounts[professionalPortfolioTabOption]
      const professionalPortfolioTabCountText =
        professionalPortfolioTabCount === undefined
          ? ''
          : ` (${professionalPortfolioTabCount})`

      return {
        value: professionalPortfolioTabOption,
        label: `${professionalPortfolioTabLabel[professionalPortfolioTabOption]}${professionalPortfolioTabCountText}`,
        icon: professionalPortfolioTabIcon[professionalPortfolioTabOption],
      }
    },
  )

  const selectProfessionalPortfolioTab = (selectedValue: string) => {
    const professionalPortfolioTabValidation =
      ProfessionalPortfolioTabSchema.safeParse(selectedValue)

    if (!professionalPortfolioTabValidation.success) {
      return
    }

    changeProfessionalPortfolioTab(professionalPortfolioTabValidation.data)
  }

  return {
    professionalPortfolioTab,
    professionalPortfolioTabItems,
    selectProfessionalPortfolioTab,
  }
}
