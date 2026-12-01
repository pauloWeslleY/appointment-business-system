import { useMutation, useQuery } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'

import { toaster } from '@/components/ui/toaster'
import { establishmentByIdQueryOptions } from '@/features/establishment/queries/establishment.query-options'
import { useMemberContext } from '@/features/members/hooks/use-member-context'
import { PERMISSION_ACTIONS, RESOURCES } from '@/shared/constants/permission'
import { hasPermission } from '@/shared/helpers/has-permission'

import { onboardingMutationOptions } from '../queries/onboarding.mutation-options'
import {
  ONBOARDING_GUIDED_STEPS,
  type OnboardingGuidedStepType,
  OnboardingStep,
} from '../types/onboarding-step.type'
import { useOnboarding } from './use-onboarding'

const ONBOARDING_STEPS_COMPLETED_INDEX = ONBOARDING_GUIDED_STEPS.length

function isOnboardingGuidedStep(
  step: string | null | undefined,
): step is OnboardingGuidedStepType {
  return ONBOARDING_GUIDED_STEPS.some((guidedStep) => guidedStep === step)
}

function findOnboardingStepIndex(step: string | null | undefined) {
  if (!isOnboardingGuidedStep(step)) {
    return ONBOARDING_STEPS_COMPLETED_INDEX
  }

  return ONBOARDING_GUIDED_STEPS.indexOf(step)
}

export function useOnboardingPage() {
  const navigate = useNavigate()
  const memberContext = useMemberContext()
  const {
    onboarding,
    onboardingError,
    isLoadingOnboarding,
    isOnboardingApplicable,
    isOnboardingCompleted,
    retryOnboarding,
  } = useOnboarding()
  const { data: onboardingEstablishment } = useQuery(
    establishmentByIdQueryOptions(onboarding?.establishmentId ?? ''),
  )
  const { mutate: completeOnboarding, isPending: isPendingCompleteOnboarding } =
    useMutation(onboardingMutationOptions.complete())

  const onboardingEstablishmentSlug = onboardingEstablishment?.slug
  const currentOnboardingStep = isOnboardingGuidedStep(onboarding?.nextStep)
    ? onboarding.nextStep
    : null
  const currentOnboardingStepIndex = findOnboardingStepIndex(
    onboarding?.nextStep,
  )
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
      onError: (error) => {
        toaster.error({
          title: 'Não foi possível concluir a configuração inicial',
          description: error.message,
        })
      },
    })
  }

  return {
    onboarding,
    onboardingError,
    isLoadingOnboarding,
    isOnboardingApplicable,
    isOnboardingCompleted,
    retryOnboarding,
    onboardingEstablishmentSlug,
    currentOnboardingStep,
    currentOnboardingStepIndex,
    canCompleteOnboarding,
    isFinishStep,
    isPendingCompleteOnboarding,
    confirmCompleteOnboarding,
  }
}
