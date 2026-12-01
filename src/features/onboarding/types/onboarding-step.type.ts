import z from 'zod'

export const OnboardingStep = {
  ORGANIZATION: 'organization',
  ACTIVATE_ORGANIZATION: 'activate_organization',
  STAFFING_MODE: 'staffing_mode',
  ADDRESS: 'address',
  OPENING_HOURS: 'opening_hours',
  FINISH: 'finish',
  COMPLETED: 'completed',
} as const

export const OnboardingStepSchema = z.enum(OnboardingStep)

export type OnboardingStepType = z.infer<typeof OnboardingStepSchema>

export const ONBOARDING_GUIDED_STEPS = [
  OnboardingStep.ORGANIZATION,
  OnboardingStep.ACTIVATE_ORGANIZATION,
  OnboardingStep.STAFFING_MODE,
  OnboardingStep.ADDRESS,
  OnboardingStep.OPENING_HOURS,
  OnboardingStep.FINISH,
] as const

export type OnboardingGuidedStepType = (typeof ONBOARDING_GUIDED_STEPS)[number]

export const onboardingStepTitle: Record<OnboardingGuidedStepType, string> = {
  [OnboardingStep.ORGANIZATION]: 'Perfil empresarial',
  [OnboardingStep.ACTIVATE_ORGANIZATION]: 'Ativação',
  [OnboardingStep.STAFFING_MODE]: 'Estabelecimento',
  [OnboardingStep.ADDRESS]: 'Endereço',
  [OnboardingStep.OPENING_HOURS]: 'Horários',
  [OnboardingStep.FINISH]: 'Conclusão',
}

export const onboardingStepDescription: Record<
  OnboardingGuidedStepType,
  string
> = {
  [OnboardingStep.ORGANIZATION]:
    'Cadastre o perfil empresarial que vai reunir seus estabelecimentos.',
  [OnboardingStep.ACTIVATE_ORGANIZATION]:
    'Ative o perfil empresarial para liberar o cadastro do estabelecimento.',
  [OnboardingStep.STAFFING_MODE]:
    'Escolha como o estabelecimento vai operar e cadastre os dados principais.',
  [OnboardingStep.ADDRESS]:
    'Informe o endereço para que os clientes encontrem o estabelecimento.',
  [OnboardingStep.OPENING_HOURS]:
    'Defina os dias e horários em que o estabelecimento atende.',
  [OnboardingStep.FINISH]:
    'Tudo pronto. Conclua a configuração inicial para começar a receber agendamentos.',
}
