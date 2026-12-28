import { useStorageImage } from '@/shared/hooks/use-get-storage-image'
import { formattedPhone } from '@/shared/utils/formatted-mask'

import { mapStatusEstablishment } from '../types/establishment-status.type'
import type { EstablishmentOrganizationProfileApiResponse } from '../types/get-establishment-api.response.type'
import { getEstablishmentStorageImageKey } from '../utils/establishment-storage-image'
import { validateOpeningHoursEstablishment } from '../utils/validate-opening-hours-establishment'

export function useEstablishmentTableRow(
  establishment: EstablishmentOrganizationProfileApiResponse,
) {
  const { data: establishmentStorageImageUrl } = useStorageImage(
    getEstablishmentStorageImageKey(establishment.imageUrl),
  )

  const establishmentStatus = mapStatusEstablishment(establishment.status)

  const {
    establishmentOpen: isEstablishmentOpen,
    openingHours: establishmentOpeningHoursLabel,
  } = validateOpeningHoursEstablishment(establishment)

  const establishmentImageUrl =
    establishmentStorageImageUrl ?? establishment.imageUrl

  const establishmentRatingPercentage = (establishment.averageRating / 5) * 100

  const establishmentFirstPhoneFormatted = establishment.phones[0]
    ? formattedPhone(establishment.phones[0])
    : 'Sem telefone'

  const textAverageRatingEstablishment = `${establishment.averageRating.toFixed(1)} (${establishment.totalReviews})`

  return {
    establishmentImageUrl,
    establishmentStatus,
    isEstablishmentOpen,
    establishmentOpeningHoursLabel,
    establishmentFirstPhoneFormatted,
    establishmentRatingPercentage,
    textAverageRatingEstablishment,
  }
}
