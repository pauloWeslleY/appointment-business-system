import { useMutation } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'

import { toaster } from '@/components/ui/toaster'

import { onboardingMutationOptions } from '../queries/onboarding.mutation-options'
import { useOnboarding } from './use-onboarding'
import { useOnboardingCurrentStep } from './use-onboarding-current-step'

export function useOnboardingCompletion() {
  const navigate = useNavigate()
  const { onboarding } = useOnboarding()
  const { onboardingEstablishmentSlug } = useOnboardingCurrentStep()
  const { mutate: completeOnboarding, isPending: isPendingCompleteOnboarding } =
    useMutation(onboardingMutationOptions.complete())

  const canCompleteOnboarding = onboarding?.steps.establishmentCreated ?? false

  const navigateAfterOnboarding = () => {
    if (!onboardingEstablishmentSlug) {
      navigate({ to: '/establishment' })

      return
    }

    navigate({
      to: '/dashboard/$slug/overview',
      params: { slug: onboardingEstablishmentSlug },
    })
  }

  const confirmCompleteOnboarding = () => {
    completeOnboarding(undefined, {
      onSuccess: () => {
        toaster.success({
          title: 'Configuração inicial concluída',
          description:
            'Seu estabelecimento está pronto para receber agendamentos.',
        })

        navigateAfterOnboarding()
      },
      onError: (completeOnboardingError) => {
        toaster.error({
          title: 'Não foi possível concluir a configuração inicial',
          description: completeOnboardingError.message,
        })
      },
    })
  }

  return {
    canCompleteOnboarding,
    isPendingCompleteOnboarding,
    confirmCompleteOnboarding,
  }
}
