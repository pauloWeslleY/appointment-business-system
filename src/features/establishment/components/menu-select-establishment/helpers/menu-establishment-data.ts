import {
  mapColorEstablishmentOpeningFilter,
  mapColorEstablishmentOpeningStatus,
  mapLabelEstablishmentOpeningFilter,
  toEstablishmentOpeningFilter,
} from '@/features/establishment/types/establishment-opening-filter.type'
import { mapStatusEstablishment } from '@/features/establishment/types/establishment-status.type'
import type { EstablishmentListApiResponse } from '@/features/establishment/types/get-establishment-api.response.type'
import { validateOpeningHoursEstablishment } from '@/features/establishment/utils/validate-opening-hours-establishment'

export function mapperEstablishmentData(
  establishment: EstablishmentListApiResponse[number],
) {
  const { establishmentOpen, openingHours: openingHoursEstablishmentInfo } =
    validateOpeningHoursEstablishment(establishment)

  const statusEstablishmentOpen =
    toEstablishmentOpeningFilter(establishmentOpen)

  const statusEstablishmentMap = mapStatusEstablishment(establishment.status)

  const nameEstablishment = establishment.name

  const colorOpenEstablishment =
    mapColorEstablishmentOpeningStatus[statusEstablishmentOpen]

  const colorPaletteOpenEstablishment =
    mapColorEstablishmentOpeningFilter[statusEstablishmentOpen]

  const labelOpenEstablishment =
    mapLabelEstablishmentOpeningFilter[statusEstablishmentOpen]

  return {
    nameEstablishment,
    colorOpenEstablishment,
    labelOpenEstablishment,
    statusEstablishmentMap,
    openingHoursEstablishmentInfo,
    colorPaletteOpenEstablishment,
  }
}
