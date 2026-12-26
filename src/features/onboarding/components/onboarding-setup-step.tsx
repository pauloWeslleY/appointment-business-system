import {
  Badge,
  Box,
  Button,
  Card,
  Flex,
  SimpleGrid,
  Skeleton,
  Stack,
  Text,
} from '@chakra-ui/react'

import FormCreateAddressPage from '@/features/address/pages/form-create-address.page'
import EstablishmentStaffingModeOptions from '@/features/establishment/components/establishment-staffing-mode-options'
import FormCreateEstablishmentPage from '@/features/establishment/pages/form-create-establishment.page'
import RegisteredOpeningHoursList from '@/features/opening-hours/components/registered-opening-hours-list'
import FormCreateOpeningHoursPage from '@/features/opening-hours/pages/form-create-opening-hours.page'
import FormCreateOrganizationProfile from '@/features/organization-profile/pages/form-create-organization-profile'
import { cardSectionCss } from '@/theme/styles/global-styles'

import { useOnboardingCompletion } from '../hooks/use-onboarding-completion'
import { useOnboardingOrganizationActivation } from '../hooks/use-onboarding-organization-activation'
import { useOnboardingSetupStep } from '../hooks/use-onboarding-setup-step'
import {
  onboardingStepDescription,
  onboardingStepTitle,
} from '../types/onboarding-step.type'

const OnboardingSetupStep = () => {
  const {
    onboardingSetupStep,
    onboardingEstablishmentId,
    isLoadingOnboarding,
    isOnboardingOrganizationStep,
    isOnboardingActivationStep,
    isOnboardingStaffingModeStep,
    isOnboardingEstablishmentStep,
    isOnboardingAddressStep,
    isOnboardingOpeningHoursStep,
    isOnboardingFinishStep,
    hasOnboardingOpeningHours,
    labelSelectedOnboardingStaffingMode,
    clearOnboardingStaffingMode,
    skipOnboardingAddress,
    skipOnboardingOpeningHours,
    finishOnboardingOpeningHours,
  } = useOnboardingSetupStep()
  const {
    isPendingActivateOnboardingOrganization,
    confirmActivateOnboardingOrganization,
  } = useOnboardingOrganizationActivation()
  const {
    canCompleteOnboarding,
    isPendingCompleteOnboarding,
    confirmCompleteOnboarding,
  } = useOnboardingCompletion()

  if (isLoadingOnboarding) {
    return <Skeleton height="200px" rounded="xl" />
  }

  return (
    <Stack gap="4">
      <Stack gap="1">
        <Text textStyle="lg" fontWeight="semibold">
          {onboardingStepTitle[onboardingSetupStep]}
        </Text>
        <Text textStyle="sm" color="fg.muted">
          {onboardingStepDescription[onboardingSetupStep]}
        </Text>
      </Stack>

      {isOnboardingOrganizationStep && (
        <Card.Root variant="outline" css={cardSectionCss}>
          <Card.Body>
            <FormCreateOrganizationProfile />
          </Card.Body>
        </Card.Root>
      )}

      {isOnboardingActivationStep && (
        <Card.Root variant="outline" css={cardSectionCss}>
          <Card.Body>
            <Flex justify="flex-end">
              <Button
                size="sm"
                rounded="lg"
                colorPalette="brand"
                loading={isPendingActivateOnboardingOrganization}
                onClick={confirmActivateOnboardingOrganization}
              >
                Ativar perfil empresarial
              </Button>
            </Flex>
          </Card.Body>
        </Card.Root>
      )}

      {isOnboardingStaffingModeStep && <EstablishmentStaffingModeOptions />}

      {isOnboardingEstablishmentStep && (
        <Stack gap="3">
          <Box textStyle="md">
            Modo de atendimento:{' '}
            <Badge variant="surface" colorPalette="gray">
              {labelSelectedOnboardingStaffingMode}
            </Badge>
          </Box>

          <Flex justify="flex-start">
            <Button
              size="xs"
              rounded="lg"
              variant="ghost"
              colorPalette="primary"
              onClick={clearOnboardingStaffingMode}
            >
              Alterar modo de atendimento
            </Button>
          </Flex>

          <FormCreateEstablishmentPage />
        </Stack>
      )}

      {isOnboardingAddressStep && (
        <FormCreateAddressPage
          establishmentId={onboardingEstablishmentId}
          onSkip={skipOnboardingAddress}
        />
      )}

      {isOnboardingOpeningHoursStep && (
        <Stack gap="3">
          <SimpleGrid columns={{ base: 1, lg: 2 }} gap="4" alignItems="start">
            <FormCreateOpeningHoursPage
              establishmentId={onboardingEstablishmentId}
              onSkip={skipOnboardingOpeningHours}
            />
            <RegisteredOpeningHoursList
              establishmentId={onboardingEstablishmentId}
            />
          </SimpleGrid>

          {hasOnboardingOpeningHours && (
            <Flex justify="flex-end">
              <Button
                size="sm"
                rounded="lg"
                colorPalette="brand"
                onClick={finishOnboardingOpeningHours}
              >
                Avançar para conclusão
              </Button>
            </Flex>
          )}
        </Stack>
      )}

      {isOnboardingFinishStep && (
        <Card.Root variant="outline" css={cardSectionCss}>
          <Card.Body>
            <Flex justify="flex-end">
              <Button
                size="sm"
                rounded="lg"
                colorPalette="brand"
                disabled={!canCompleteOnboarding}
                loading={isPendingCompleteOnboarding}
                onClick={confirmCompleteOnboarding}
              >
                Concluir configuração
              </Button>
            </Flex>
          </Card.Body>
        </Card.Root>
      )}
    </Stack>
  )
}

export default OnboardingSetupStep
