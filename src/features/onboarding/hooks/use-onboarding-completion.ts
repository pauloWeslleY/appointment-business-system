import { useMutation } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'

import { toaster } from '@/components/ui/toaster'
import { useMemberContext } from '@/features/members/hooks/use-member-context'
import { PERMISSION_ACTIONS, RESOURCES } from '@/shared/constants/permission'
import { hasPermission } from '@/shared/helpers/has-permission'

import { onboardingMutationOptions } from '../queries/onboarding.mutation-options'
import { OnboardingStep } from '../types/onboarding-step.type'
import { useOnboarding } from './use-onboarding'
import { useOnboardingCurrentStep } from './use-onboarding-current-step'

export function useOnboardingCompletion() {
  const navigate = useNavigate()
  const memberContext = useMemberContext()
  const { onboarding } = useOnboarding()
  const { currentOnboardingStep, onboardingEstablishmentSlug } =
    useOnboardingCurrentStep()
  const { mutate: completeOnboarding, isPending: isPendingCompleteOnboarding } =
    useMutation(onboardingMutationOptions.complete())

  const hasOnboardingEstablishment =
    onboarding?.steps.establishmentCreated ?? false
  const canCompleteOrganizationOnboarding = hasPermission(
    memberContext?.permissions ?? [],
    {
      resource: RESOURCES.ORGANIZATION_PROFILE,
      action: PERMISSION_ACTIONS.UPDATE,
    },
  )
  const canCompleteOnboarding =
    hasOnboardingEstablishment && canCompleteOrganizationOnboarding
  const isFinishStep = currentOnboardingStep === OnboardingStep.FINISH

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
    isFinishStep,
    isPendingCompleteOnboarding,
    confirmCompleteOnboarding,
  }
}
