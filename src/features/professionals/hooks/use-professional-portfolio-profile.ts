import { useQuery } from '@tanstack/react-query'

import { professionalDetailsQueryOptions } from '../queries/professionals.query-options'
import { formatProfessionalPortfolioMonthYear } from '../utils/professional-portfolio-date'
import { useProfessionalPortfolioScope } from './use-professional-portfolio-scope'

export function useProfessionalPortfolioProfile() {
  const { professionalPortfolioScope, establishmentTimezone } =
    useProfessionalPortfolioScope()

  const {
    data: professionalDetails,
    isPending: isLoadingProfessionalDetails,
    error: professionalDetailsError,
  } = useQuery(
    professionalDetailsQueryOptions(
      professionalPortfolioScope.professionalId,
      professionalPortfolioScope.userId,
      professionalPortfolioScope.organizationId ?? undefined,
    ),
  )

  const professionalDisplayName =
    professionalDetails?.professional.displayName ?? 'Profissional'
  const professionalFirstName = professionalDisplayName.split(' ')[0]
  const professionalImageUrl = professionalDetails?.professional.imageUrl
  const professionalSpecialty = professionalDetails?.employment.specialty
  const professionalEmploymentCreatedAt =
    professionalDetails?.employment.createdAt
  const professionalEmploymentSinceText = professionalEmploymentCreatedAt
    ? `na casa desde ${formatProfessionalPortfolioMonthYear(professionalEmploymentCreatedAt, establishmentTimezone)}`
    : null
  const professionalProfileSubtitle = [
    professionalSpecialty,
    professionalEmploymentSinceText,
  ]
    .filter(Boolean)
    .join(' · ')
  const hasProfessionalProfileSubtitle = professionalProfileSubtitle.length > 0

  return {
    professionalDisplayName,
    professionalFirstName,
    professionalImageUrl,
    professionalProfileSubtitle,
    hasProfessionalProfileSubtitle,
    isLoadingProfessionalDetails,
    professionalDetailsError,
  }
}
