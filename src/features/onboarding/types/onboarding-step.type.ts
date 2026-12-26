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

export const OnboardingGuidedStep = {
  ORGANIZATION: OnboardingStep.ORGANIZATION,
  ACTIVATE_ORGANIZATION: OnboardingStep.ACTIVATE_ORGANIZATION,
  STAFFING_MODE: OnboardingStep.STAFFING_MODE,
  ESTABLISHMENT: 'establishment',
  ADDRESS: OnboardingStep.ADDRESS,
  OPENING_HOURS: OnboardingStep.OPENING_HOURS,
  FINISH: OnboardingStep.FINISH,
} as const

export const ONBOARDING_GUIDED_STEPS = Object.values(OnboardingGuidedStep)

export type OnboardingGuidedStepType =
  (typeof OnboardingGuidedStep)[keyof typeof OnboardingGuidedStep]

export const onboardingStepTitle: Record<OnboardingGuidedStepType, string> = {
  [OnboardingGuidedStep.ORGANIZATION]: 'Perfil empresarial',
  [OnboardingGuidedStep.ACTIVATE_ORGANIZATION]: 'Ativação',
  [OnboardingGuidedStep.STAFFING_MODE]: 'Modo de atendimento',
  [OnboardingGuidedStep.ESTABLISHMENT]: 'Estabelecimento',
  [OnboardingGuidedStep.ADDRESS]: 'Endereço',
  [OnboardingGuidedStep.OPENING_HOURS]: 'Horários',
  [OnboardingGuidedStep.FINISH]: 'Conclusão',
}

export const onboardingStepDescription: Record<
  OnboardingGuidedStepType,
  string
> = {
  [OnboardingGuidedStep.ORGANIZATION]:
    'Cadastre o perfil empresarial que vai reunir seus estabelecimentos.',
  [OnboardingGuidedStep.ACTIVATE_ORGANIZATION]:
    'Ative o perfil empresarial para liberar o cadastro do estabelecimento.',
  [OnboardingGuidedStep.STAFFING_MODE]:
    'Escolha se o estabelecimento vai operar com um único profissional ou em equipe.',
  [OnboardingGuidedStep.ESTABLISHMENT]:
    'Cadastre os dados principais do estabelecimento.',
  [OnboardingGuidedStep.ADDRESS]:
    'Informe o endereço para que os clientes encontrem o estabelecimento.',
  [OnboardingGuidedStep.OPENING_HOURS]:
    'Defina os dias e horários em que o estabelecimento atende.',
  [OnboardingGuidedStep.FINISH]:
    'Tudo pronto. Conclua a configuração inicial para começar a receber agendamentos.',
}
