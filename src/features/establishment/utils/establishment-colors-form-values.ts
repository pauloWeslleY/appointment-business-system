import type { EstablishmentColorsForm } from '../types/establishment-colors-form.type'
import type { EstablishmentSettingsApiResponse } from '../types/establishment-settings.type'

export const getEstablishmentColorsFormValues = (
  settings?: EstablishmentSettingsApiResponse,
): EstablishmentColorsForm => ({
  primaryColor: settings?.primaryColor ?? '',
  secondaryColor: settings?.secondaryColor ?? '',
  tertiaryColor: settings?.tertiaryColor ?? '',
})
