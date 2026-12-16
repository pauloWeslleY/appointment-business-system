import { useMutation } from '@tanstack/react-query'

import { toaster } from '@/components/ui/toaster'
import { useAppSession } from '@/features/authentication/hooks/use-app-session'

import { onboardingMutationOptions } from '../queries/onboarding.mutation-options'
import { useOnboarding } from './use-onboarding'

export function useOnboardingOrganizationActivation() {
  const { onboarding } = useOnboarding()
  const { refetch: refetchAppSession } = useAppSession()
  const {
    mutate: activateOnboardingOrganization,
    isPending: isPendingActivateOnboardingOrganization,
  } = useMutation(onboardingMutationOptions.activateOrganization())

  const onboardingOrganizationId = onboarding?.organizationId

  const confirmActivateOnboardingOrganization = () => {
    if (!onboardingOrganizationId) {
      toaster.error({
        title: 'Não foi possível ativar o perfil empresarial',
        description: 'Perfil empresarial não encontrado.',
      })

      return
    }

    activateOnboardingOrganization(
      { organizationId: onboardingOrganizationId },
      {
        onSuccess: () => {
          void refetchAppSession()
        },
        onError: (activateOnboardingOrganizationError) => {
          toaster.error({
            title: 'Não foi possível ativar o perfil empresarial',
            description: activateOnboardingOrganizationError.message,
          })
        },
      },
    )
  }

  return {
    isPendingActivateOnboardingOrganization,
    confirmActivateOnboardingOrganization,
  }
}
