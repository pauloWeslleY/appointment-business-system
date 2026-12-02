import {
  Alert,
  Box,
  Button,
  chakra,
  Flex,
  HStack,
  Icon,
  Stack,
  Text,
  VStack,
} from '@chakra-ui/react'
import { Link } from '@tanstack/react-router'
import { LogIn } from 'lucide-react'

import InputField from '@/components/input-field'
import Logotipo from '@/components/logotipo'
import ProgressBarPassword from '@/components/progress-bar-password'
import { Field } from '@/components/ui/field'
import { PasswordInput } from '@/components/ui/password-input'
import { getLandingHref } from '@/shared/config/site-domains'
import { inputFieldCss } from '@/theme/styles/global-styles'

import LegalDocumentsReference from '../components/legal-documents-reference'
import { useRegisterPage } from '../hooks/use-register-page'

const FormRegister = () => {
  const {
    register,
    handleSubmit,
    onSubmitRegister,
    password,
    errors,
    isSubmitting,
    hasRedirectTo,
  } = useRegisterPage()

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
      <Stack gap={{ base: '4', md: '8' }}>
        <Box asChild display={{ base: 'block', md: 'none' }}>
          <Link to="/">
            <div>
              <Logotipo
                variant="horizontal"
                w="38"
                h="14"
                objectFit="contain"
                flexShrink="0"
              />
            </div>
          </Link>
        </Box>

        <div>
          <Text
            as="h2"
            fontSize={{ base: '2xl', md: '3xl' }}
            fontWeight="semibold"
            color={{ base: 'navy.800', _dark: 'sea.200' }}
          >
            Crie sua conta
          </Text>
          <Text color={{ base: 'gray.500', _dark: 'gray.400' }}>
            Insira suas informações para criar sua conta.
          </Text>
          <Button
            asChild
            variant="plain"
            display={{ base: 'inline-flex', md: 'none' }}
            size="xs"
            px="0"
            transition="colors"
            color={{ _light: 'sea.700', _dark: 'sea.100' }}
            _hover={{ color: { _light: 'sea.900', _dark: 'sea.500' } }}
          >
            <Link to={getLandingHref()}>Voltar para o site</Link>
          </Button>
        </div>
      </Stack>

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
            invalid={!!errors.password}
            errorText={errors.password?.message}
          >
            <PasswordInput
              {...register('password')}
              placeholder="Digite sua senha"
              size="sm"
              variant="subtle"
              css={inputFieldCss}
            />
          </Field>

          <ProgressBarPassword password={password} w="full" />
        </Flex>

        <Button
          type="submit"
          w="full"
          rounded="lg"
          variant="surface"
          loading={isSubmitting}
          loadingText="Processando..."
          colorPalette="brand"
        >
          Criar conta
          <Icon as={LogIn} boxSize="5" />
        </Button>

        <HStack
          flexWrap="wrap"
          align="baseline"
          justify="flex-start"
          alignSelf="flex-start"
          gap="1"
          fontSize="sm"
        >
          <Text>Já tem uma conta?</Text>
          <Button
            rounded="lg"
            asChild
            variant="plain"
            size="sm"
            px="0"
            transition="colors"
            color={{ base: 'sea.600', _dark: 'sea.400' }}
            _hover={{ color: { base: 'sea.900', _dark: 'sea.700' } }}
          >
            <Link to="/login">Faça login</Link>
          </Button>
        </HStack>

        {errors.root?.message && (
          <Alert.Root status="error" variant="subtle" rounded="xl">
            <Alert.Indicator />
            <Alert.Title>{errors.root.message}</Alert.Title>
          </Alert.Root>
        )}
        <LegalDocumentsReference />
      </VStack>
    </chakra.form>
  )
}

export default FormRegister
