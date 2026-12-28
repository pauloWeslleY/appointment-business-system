import { parseAsStringLiteral, useQueryState } from 'nuqs'

import {
  ESTABLISHMENT_STAFFING_MODES,
  EstablishmentStaffingModeSchema,
} from '../types/establishment-staffing-mode.type'

export function useEstablishmentStaffingModeSelection() {
  const [
    selectedEstablishmentStaffingMode,
    setSelectedEstablishmentStaffingMode,
  ] = useQueryState(
    'staffing_mode',
    parseAsStringLiteral(ESTABLISHMENT_STAFFING_MODES),
  )

  const hasSelectedEstablishmentStaffingMode =
    selectedEstablishmentStaffingMode !== null

  const selectEstablishmentStaffingMode = (
    selectedStaffingModeValue: string | null,
    onEstablishmentStaffingModeSelected?: () => void,
  ) => {
    const establishmentStaffingModeValidation =
      EstablishmentStaffingModeSchema.safeParse(selectedStaffingModeValue)

    if (!establishmentStaffingModeValidation.success) {
      return
    }

    void setSelectedEstablishmentStaffingMode(
      establishmentStaffingModeValidation.data,
    )

    onEstablishmentStaffingModeSelected?.()
  }

  const clearEstablishmentStaffingMode = () => {
    void setSelectedEstablishmentStaffingMode(null)
  }

  return {
    selectedEstablishmentStaffingMode,
    hasSelectedEstablishmentStaffingMode,
    selectEstablishmentStaffingMode,
    clearEstablishmentStaffingMode,
  }
}
