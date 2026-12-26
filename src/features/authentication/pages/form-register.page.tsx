import {
  Alert,
  Button,
  chakra,
  Collapsible,
  Flex,
  Icon,
  VisuallyHidden,
  VStack,
} from '@chakra-ui/react'
import { CheckCircle2Icon, LogInIcon } from 'lucide-react'

import InputField from '@/components/input-field'
import PasswordRequirementsChecklist from '@/components/password-requirements-checklist'
import PasswordStrengthMeter from '@/components/password-strength-meter'
import { Field } from '@/components/ui/field'
import { PasswordInput } from '@/components/ui/password-input'
import {
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
} from '@/shared/utils/regex-password-requirement'
import { inputFieldCss } from '@/theme/styles/global-styles'

import FormHeaderAuthentication from '../components/form-header-authentication'
import LegalDocumentsReference from '../components/legal-documents-reference'
import { useRegisterPage } from '../hooks/use-register-page'

const validPasswordColor = {
  _light: 'green.500',
  _dark: 'green.300',
}

const FormRegister = () => {
  const {
    register,
    handleSubmit,
    onSubmitRegister,
    passwordForRequirements,
    passwordStrength,
    isRegistrationPasswordValid,
    errors,
    isSubmitting,
    hasRedirectTo,
  } = useRegisterPage()
  const passwordError = isRegistrationPasswordValid
    ? undefined
    : errors.password

  return (
    <chakra.form
      onSubmit={handleSubmit(onSubmitRegister)}
      h="full"
      w="full"
      display="flex"
      flexDirection="column"
      justifyContent="center"
      gap={{ base: '4', md: '8' }}
      autoComplete="off"
    >
      <FormHeaderAuthentication
        title="Crie sua conta"
        description="Insira suas informações para criar sua conta."
      />

      {hasRedirectTo && (
        <Alert.Root status="info" variant="surface" rounded="xl">
          <Alert.Indicator />
          <Alert.Title>Utilize o e-mail que recebeu o convite</Alert.Title>
        </Alert.Root>
      )}

      <VStack gap={{ base: '4' }}>
        <Field
          label="Usuário"
          invalid={!!errors.username}
          errorText={errors.username?.message}
        >
          <InputField
            {...register('username')}
            placeholder="Digite seu usuário"
          />
        </Field>

        <Field
          label="E-mail"
          invalid={!!errors.email}
          errorText={errors.email?.message}
        >
          <InputField {...register('email')} placeholder="Digite seu email" />
        </Field>

        <Flex w="full" flexDir="column" gap="2">
          <Field
            label="Senha"
            helperText={`Use de ${PASSWORD_MIN_LENGTH} a ${PASSWORD_MAX_LENGTH} caracteres.`}
            invalid={!!passwordError}
            errorText={passwordError?.message}
          >
            <PasswordInput
              {...register('password')}
              autoComplete="new-password"
              placeholder="Digite sua senha"
              size="sm"
              variant="subtle"
              css={[
                inputFieldCss,
                isRegistrationPasswordValid && {
                  borderColor: validPasswordColor,
                  _focusVisible: {
                    outlineColor: validPasswordColor,
                  },
                },
              ]}
              endAdornment={
                isRegistrationPasswordValid && (
                  <Icon
                    as={CheckCircle2Icon}
                    boxSize="4"
                    color={validPasswordColor}
                    aria-hidden="true"
                  />
                )
              }
            />
          </Field>

          <VisuallyHidden role="status">
            {isRegistrationPasswordValid &&
              'Senha atende a todos os requisitos.'}
          </VisuallyHidden>

          <PasswordStrengthMeter strength={passwordStrength} />
          <PasswordRequirementsChecklist password={passwordForRequirements} />
        </Flex>

        <Button
          type="submit"
          w="full"
          rounded="lg"
          loading={isSubmitting}
          loadingText="Processando..."
          colorPalette="brand"
        >
          Criar conta
          <Icon as={LogInIcon} boxSize="5" />
        </Button>

        {errors.root?.message && (
          <Alert.Root status="error" variant="subtle" rounded="xl">
            <Alert.Indicator />
            <Alert.Title>{errors.root.message}</Alert.Title>
          </Alert.Root>
        )}

        <Collapsible.Root open={!!errors.root?.message}>
          <Collapsible.Content>
            <Alert.Root status="error" variant="subtle" rounded="xl">
              <Alert.Indicator />
              <Alert.Title>{errors.root?.message}</Alert.Title>
            </Alert.Root>
          </Collapsible.Content>
        </Collapsible.Root>

        <LegalDocumentsReference />
      </VStack>
    </chakra.form>
  )
}

export default FormRegister
