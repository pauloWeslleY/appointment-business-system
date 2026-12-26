import {
  PROFESSIONAL_CUSTOMER_RELATIONSHIPS,
  ProfessionalCustomerRelationship,
  professionalCustomerRelationshipColorPalette,
  professionalCustomerRelationshipLabel,
  type ProfessionalCustomerRelationshipType,
} from '../types/professional-customer-relationship.type'
import { useProfessionalCustomersSearch } from './use-professional-customers-search'
import { useProfessionalMetrics } from './use-professional-metrics'

export function useProfessionalCustomerRelationshipTabs() {
  const {
    professionalCustomerRelationship,
    selectProfessionalCustomerRelationship,
  } = useProfessionalCustomersSearch()
  const { professionalMetrics } = useProfessionalMetrics()

  const professionalCustomerRelationshipCounts: Record<
    ProfessionalCustomerRelationshipType,
    number | undefined
  > = {
    [ProfessionalCustomerRelationship.ALL]:
      professionalMetrics?.portfolioCustomers,
    [ProfessionalCustomerRelationship.ATTENDED]:
      professionalMetrics?.attendedCustomers,
    [ProfessionalCustomerRelationship.WITH_UPCOMING]: undefined,
    [ProfessionalCustomerRelationship.NEVER_ATTENDED]: professionalMetrics
      ? professionalMetrics.portfolioCustomers -
        professionalMetrics.attendedCustomers
      : undefined,
  }

  const professionalCustomerRelationshipItems =
    PROFESSIONAL_CUSTOMER_RELATIONSHIPS.map(
      (professionalCustomerRelationshipOption) => {
        const professionalCustomerRelationshipCount =
          professionalCustomerRelationshipCounts[
            professionalCustomerRelationshipOption
          ]
        const professionalCustomerRelationshipCountText =
          professionalCustomerRelationshipCount === undefined
            ? ''
            : ` · ${professionalCustomerRelationshipCount}`
        const professionalCustomerRelationshipColor =
          professionalCustomerRelationshipColorPalette[
            professionalCustomerRelationshipOption
          ]

        return {
          value: professionalCustomerRelationshipOption,
          label: `${professionalCustomerRelationshipLabel[professionalCustomerRelationshipOption]}${professionalCustomerRelationshipCountText}`,
          colorPalette: professionalCustomerRelationshipColor,
          selectedOutlineColor: `${professionalCustomerRelationshipColor}.500/40`,
        }
      },
    )

  return {
    professionalCustomerRelationship,
    professionalCustomerRelationshipItems,
    selectProfessionalCustomerRelationship,
  }
}
