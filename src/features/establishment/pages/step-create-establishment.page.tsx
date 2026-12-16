import {
  Alert,
  Button,
  ButtonGroup,
  Flex,
  For,
  HStack,
  Icon,
  SimpleGrid,
  Steps,
  Text,
} from '@chakra-ui/react'
import { Link } from '@tanstack/react-router'
import { Users2Icon } from 'lucide-react'
import type { ReactElement } from 'react'

import EstablishmentAddressStepPage from '@/features/address/pages/establishment-address-step.page'
import { useOnboarding } from '@/features/onboarding/hooks/use-onboarding'
import RegisteredOpeningHoursList from '@/features/opening-hours/components/registered-opening-hours-list'
import FormCreateOpeningHoursPage from '@/features/opening-hours/pages/form-create-opening-hours.page'

import EstablishmentStaffingModeOptions from '../components/establishment-staffing-mode-options'
import StepSummaryCreateEstablishmentSuccess from '../components/step-summary-create-establishment-success'
import { CREATE_ESTABLISHMENT_STEP } from '../constants/create-establishment-step'
import { storageEstablishment } from '../helpers/storage-establishment'
import { useStepCreateEstablishment } from '../hooks/use-step-create-establishment'
import FormCreateEstablishmentPage from './form-create-establishment.page'

const steps = [
  { title: 'Modo de atendimento' },
  { title: 'Cadastrar Estabelecimento' },
  { title: 'Cadastrar Endereço' },
  { title: 'Cadastrar Horários' },
]

const StepCreateEstablishmentPage = () => {
  const {
    createdEstablishment: establishment,
    stepCreateEstablishment,
    onChangeStepCreateEstablishment,
    goToCreateEstablishmentForm,
    nextStepCreateEstablishment,
    labelSelectedOnboardingStaffingMode,
  } = useStepCreateEstablishment()
  const { isOnboardingPending } = useOnboarding()

  function handleClearSessionEstablishment() {
    storageEstablishment.delete()
  }

  const renderStepContent = () => {
    const step: Record<number, ReactElement> = {
      [CREATE_ESTABLISHMENT_STEP.STAFFING_MODE]: (
        <Steps.Content index={CREATE_ESTABLISHMENT_STEP.STAFFING_MODE}>
          <EstablishmentStaffingModeOptions
            onSelected={goToCreateEstablishmentForm}
          />
        </Steps.Content>
      ),
      [CREATE_ESTABLISHMENT_STEP.ESTABLISHMENT]: (
        <Steps.Content index={CREATE_ESTABLISHMENT_STEP.ESTABLISHMENT}>
          <HStack mb="4" pl="2">
            <Text textStyle="label">Modo de atendimento: </Text>
            <Flex
              w="fit"
              align="center"
              gap="2"
              px="2"
              py="1"
              shadow="shape"
              rounded="lg"
              borderWidth="1px"
              borderColor={{
                _light: 'secondary.200',
                _dark: 'secondary.500/30',
              }}
              bg={{
                _light: 'secondary.100',
                _dark: 'secondary.700',
              }}
              color={{
                _light: 'sea.800',
                _dark: 'sea.400',
              }}
            >
              <Icon as={Users2Icon} boxSize="4" />
              {labelSelectedOnboardingStaffingMode}
            </Flex>
          </HStack>

          <FormCreateEstablishmentPage />
        </Steps.Content>
      ),
      [CREATE_ESTABLISHMENT_STEP.ADDRESS]: (
        <Steps.Content index={CREATE_ESTABLISHMENT_STEP.ADDRESS}>
          <EstablishmentAddressStepPage
            establishmentId={establishment?.id}
            onContinue={nextStepCreateEstablishment}
          />
        </Steps.Content>
      ),
      [CREATE_ESTABLISHMENT_STEP.OPENING_HOURS]: (
        <Steps.Content index={CREATE_ESTABLISHMENT_STEP.OPENING_HOURS}>
          <SimpleGrid columns={{ base: 1, lg: 2 }} gap="4" alignItems="start">
            <FormCreateOpeningHoursPage
              establishmentId={establishment?.id}
              onSkip={nextStepCreateEstablishment}
            />
            <RegisteredOpeningHoursList establishmentId={establishment?.id} />
          </SimpleGrid>
        </Steps.Content>
      ),
    }

    return step[stepCreateEstablishment]
  }

  return (
    <Steps.Root
      step={stepCreateEstablishment}
      onStepChange={(e) => onChangeStepCreateEstablishment(e.step)}
      count={steps.length}
      variant="subtle"
    >
      <Steps.List flexWrap="wrap" gap="3">
        <For each={steps}>
          {(step, index) => (
            <Steps.Item key={index} index={index} title={step.title}>
              <Steps.Indicator
                _current={{
                  bg: {
                    _light: 'sea.300',
                    _dark: 'sea.700',
                  },
                  color: {
                    _light: 'navy.600',
                    _dark: 'navy.900',
                  },
                }}
                _incomplete={{
                  bg: {
                    _light: 'slate.400/30',
                    _dark: 'slate.900',
                  },
                  color: {
                    _light: 'gray.800',
                    _dark: 'navy.200',
                  },
                }}
              />
              <Steps.Title>{step.title}</Steps.Title>
              <Steps.Separator
                bg={{
                  _light: 'slate.200',
                  _dark: 'slate.900',
                }}
              />
            </Steps.Item>
          )}
        </For>
      </Steps.List>

      {renderStepContent()}

      <Steps.CompletedContent>
        <Alert.Root status="success" variant="surface" rounded="lg" mb="2">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Estabelecimento cadastrado com sucesso!</Alert.Title>
            <Alert.Description>
              O estabelecimento foi cadastrado com sucesso no sistema.
            </Alert.Description>
          </Alert.Content>
        </Alert.Root>

        {establishment && (
          <StepSummaryCreateEstablishmentSuccess
            slug={establishment.slug}
            establishmentId={establishment.id}
          />
        )}

        <Flex
          colorPalette="tertiary"
          mt="2"
          gap="2"
          justify="flex-end"
          flexWrap="wrap"
        >
          <Button
            asChild
            rounded="lg"
            variant="surface"
            onClick={handleClearSessionEstablishment}
          >
            <Link to="/establishment">Lista de estabelecimentos</Link>
          </Button>

          {establishment && (
            <Button
              asChild
              variant="surface"
              rounded="lg"
              onClick={handleClearSessionEstablishment}
            >
              <Link
                to="/establishment/$establishmentSlug"
                params={{ establishmentSlug: establishment.slug }}
                search={{ tab: 'edit' }}
              >
                Editar estabelecimento
              </Link>
            </Button>
          )}

          {isOnboardingPending && (
            <Button
              asChild
              rounded="lg"
              colorPalette="brand"
              onClick={handleClearSessionEstablishment}
            >
              <Link to="/onboarding">Continuar configuração inicial</Link>
            </Button>
          )}
        </Flex>
      </Steps.CompletedContent>

      <ButtonGroup size="xs" variant="subtle" colorPalette="primary">
        {stepCreateEstablishment !== 0 && (
          <Steps.PrevTrigger asChild>
            <Button rounded="lg" disabled={establishment?.created}>
              Anterior
            </Button>
          </Steps.PrevTrigger>
        )}
        <Steps.NextTrigger asChild>
          <Button rounded="lg">Próximo</Button>
        </Steps.NextTrigger>
      </ButtonGroup>
    </Steps.Root>
  )
}

export default StepCreateEstablishmentPage
