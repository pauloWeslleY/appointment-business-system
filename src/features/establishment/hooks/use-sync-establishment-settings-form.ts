import { useEffect, useRef } from 'react'
import type { FieldValues, UseFormReturn } from 'react-hook-form'

import type { EstablishmentSettingsApiResponse } from '../types/establishment-settings.type'

export function useSyncEstablishmentSettingsForm<
  TSettingsFormValues extends FieldValues,
>(
  formEstablishmentSettings: UseFormReturn<TSettingsFormValues>,
  establishmentSettings: EstablishmentSettingsApiResponse | undefined,
  establishmentSettingsScopeIdentity: string,
  toSettingsFormValues: (
    establishmentSettings: EstablishmentSettingsApiResponse,
  ) => TSettingsFormValues,
) {
  const loadedEstablishmentSettingsIdentity = useRef<string | undefined>(
    undefined,
  )

  useEffect(() => {
    if (!establishmentSettings) {
      return
    }

    const establishmentSettingsIdentity = [
      establishmentSettingsScopeIdentity,
      establishmentSettings.id,
    ].join(':')

    formEstablishmentSettings.reset(
      toSettingsFormValues(establishmentSettings),
      {
        keepDirtyValues:
          loadedEstablishmentSettingsIdentity.current ===
          establishmentSettingsIdentity,
      },
    )

    loadedEstablishmentSettingsIdentity.current = establishmentSettingsIdentity
  }, [
    establishmentSettings,
    formEstablishmentSettings,
    establishmentSettingsScopeIdentity,
    toSettingsFormValues,
  ])
}
