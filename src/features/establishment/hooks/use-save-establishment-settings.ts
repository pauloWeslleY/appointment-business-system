import { useMutation } from '@tanstack/react-query'
import { useRouter } from '@tanstack/react-router'

import { toaster } from '@/components/ui/toaster'

import { establishmentMutationOptions } from '../queries/establishment.mutation-options'
import type {
  EstablishmentSettingsApiResponse,
  EstablishmentSettingsScope,
} from '../types/establishment-settings.type'

interface UseSaveEstablishmentSettingsOptions {
  isCurrentEstablishmentSettingsScope: (
    establishmentSettingsScope: EstablishmentSettingsScope,
  ) => Promise<boolean>
  onSaved: (
    savedEstablishmentSettings: EstablishmentSettingsApiResponse,
  ) => void
  successMessage: string
}

export function useSaveEstablishmentSettings({
  isCurrentEstablishmentSettingsScope,
  onSaved,
  successMessage,
}: UseSaveEstablishmentSettingsOptions) {
  const router = useRouter()
  const saveEstablishmentSettingsOptions =
    establishmentMutationOptions.uploadSettings()

  return useMutation({
    ...saveEstablishmentSettingsOptions,
    onSuccess: async (...saveEstablishmentSettingsSuccessParams) => {
      await saveEstablishmentSettingsOptions.onSuccess?.(
        ...saveEstablishmentSettingsSuccessParams,
      )
      const [savedEstablishmentSettings, saveEstablishmentSettingsInput] =
        saveEstablishmentSettingsSuccessParams

      if (
        !(await isCurrentEstablishmentSettingsScope(
          saveEstablishmentSettingsInput.scope,
        ))
      ) {
        return
      }

      onSaved(savedEstablishmentSettings)
      await router.invalidate()
      toaster.success({ title: successMessage })
    },
    onError: (saveEstablishmentSettingsError) => {
      toaster.error({
        title: 'Não foi possível salvar as configurações.',
        description: saveEstablishmentSettingsError.message,
      })
    },
  })
}
