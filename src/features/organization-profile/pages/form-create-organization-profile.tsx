import { Alert, Box, Button, chakra, Flex, Group, Icon } from '@chakra-ui/react'
import { PlusIcon } from 'lucide-react'
import { Controller } from 'react-hook-form'
import { PatternFormat } from 'react-number-format'

import InputField from '@/components/input-field'
import { Field } from '@/components/ui/field'
import { inputFieldCss } from '@/theme/styles/global-styles'

import { useFormCreateOrganizationProfile } from '../hooks/use-form-create-organization-profile'

const FormCreateOrganizationProfile = () => {
  const {
    control,
    errors,
    isPendingCreateOrganizationProfile,
    register,
    handleSubmit,
    handleCreateOrganizationProfile,
    syncNameFromTradeName,
  } = useFormCreateOrganizationProfile()

  return (
    <chakra.form
      noValidate
      autoComplete="off"
      onSubmit={handleSubmit(handleCreateOrganizationProfile)}
      w="full"
      display="flex"
      flexDir="column"
      gap={{ base: '4', md: '6' }}
    >
      <Flex
        aria-label="form-create-organization-profile"
        flexDir="column"
        gap={{ base: '4' }}
      >
        <Box
          w="full"
          display="grid"
          gridTemplateColumns="repeat(auto-fit, minmax(min(100%, 200px), 1fr))"
          gap={{ base: '4' }}
        >
          <Field
            label="Razão social"
            optionalText=" *"
            invalid={!!errors.profile?.legalName}
            errorText={errors.profile?.legalName?.message}
          >
            <InputField
              {...register('profile.legalName')}
              placeholder="Ex: Minha Empresa LTDA"
              css={inputFieldCss}
            />
          </Field>

          <Field
            label="Nome fantasia"
            optionalText=" *"
            invalid={!!errors.profile?.tradeName}
            errorText={errors.profile?.tradeName?.message}
          >
            <InputField
              {...register('profile.tradeName')}
              placeholder="Ex: Minha Empresa"
              css={inputFieldCss}
            />
          </Field>

          <Field
            label="E-mail"
            optionalText=" *"
            invalid={!!errors.profile?.email}
            errorText={errors.profile?.email?.message}
          >
            <InputField
              {...register('profile.email')}
              placeholder="contato@minhaempresa.com"
              css={inputFieldCss}
            />
          </Field>

          <Controller
            name="profile.phone"
            control={control}
            render={({ field }) => (
              <Field
                label="Telefone comercial"
                optionalText=" *"
                invalid={!!errors.profile?.phone}
                errorText={errors.profile?.phone?.message}
              >
                <PatternFormat
                  value={field.value}
                  onValueChange={(values) => field.onChange(values.value)}
                  format="(##) #####-####"
                  placeholder="(00) 00000-0000"
                  mask="_"
                  customInput={InputField}
                  css={inputFieldCss}
                />
              </Field>
            )}
          />
        </Box>

        <Field
          label="Nome do perfil empresarial"
          optionalText=" *"
          invalid={!!errors.name}
          errorText={errors.name?.message}
          helperText="Nome utilizado para identificar sua empresa no sistema."
        >
          <Group
            w="full"
            alignItems="center"
            flexDirection={{
              base: 'column',
              md: 'row',
            }}
          >
            <InputField
              {...register('name')}
              placeholder="Ex: Minha Empresa"
              css={inputFieldCss}
            />
            <Button size="xs" rounded="lg" onClick={syncNameFromTradeName}>
              Utilizar nome fantasia
            </Button>
          </Group>
        </Field>
      </Flex>

      {errors.root && (
        <Alert.Root status="error" variant="subtle" rounded="lg">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Erro</Alert.Title>
            <Alert.Description>{errors.root.message}</Alert.Description>
          </Alert.Content>
        </Alert.Root>
      )}

      <Button
        type="submit"
        rounded="lg"
        loading={isPendingCreateOrganizationProfile}
        variant="solid"
        colorPalette="brand"
        alignSelf="flex-end"
      >
        <Icon as={PlusIcon} boxSize="5" />
        Criar perfil empresarial
      </Button>
    </chakra.form>
  )
}

export default FormCreateOrganizationProfile
