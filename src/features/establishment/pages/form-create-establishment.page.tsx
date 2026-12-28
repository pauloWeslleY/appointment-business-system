import {
  Button,
  Card,
  chakra,
  GridItem,
  Group,
  InputGroup,
  SimpleGrid,
} from '@chakra-ui/react'
import { FormProvider } from 'react-hook-form'

import InputField from '@/components/input-field'
import { Field } from '@/components/ui/field'
import { env } from '@/shared/config/env'
import { cardSectionCss } from '@/theme/styles/global-styles'

import EstablishmentStaffingModeField from '../components/establishment-staffing-mode-field'
import FormTelephoneEstablishment from '../components/form-telephone-establishment'
import { ESTABLISHMENT_WEBSITE_PATH_MAX_LENGTH } from '../constants/establishment-website'
import { useFormCreateEstablishment } from '../hooks/use-form-create-establishment'

const FormCreateEstablishmentPage = () => {
  const {
    formCreateEstablishment,
    isStaffingModePreselected,
    isPendingCreateEstablishment,
    handleCreateEstablishment,
    handleGenerateUrlCreateEstablishment,
  } = useFormCreateEstablishment()

  return (
    <Card.Root variant="outline" {...cardSectionCss}>
      <FormProvider {...formCreateEstablishment}>
        <chakra.form
          noValidate
          w="full"
          onSubmit={formCreateEstablishment.handleSubmit(
            handleCreateEstablishment,
          )}
        >
          <SimpleGrid columns={{ base: 1, md: 3 }} gap="4" w="full">
            {!isStaffingModePreselected && <EstablishmentStaffingModeField />}

            <Field
              label="Nome do estabelecimento"
              optionalText="*"
              invalid={!!formCreateEstablishment.formState.errors.name}
              errorText={formCreateEstablishment.formState.errors.name?.message}
            >
              <InputField
                {...formCreateEstablishment.register('name')}
                placeholder="Ex: Meu Estabelecimento"
              />
            </Field>

            <Field
              label="E-mail do estabelecimento"
              optionalText="*"
              invalid={!!formCreateEstablishment.formState.errors.email}
              errorText={
                formCreateEstablishment.formState.errors.email?.message
              }
            >
              <InputField
                {...formCreateEstablishment.register('email')}
                placeholder="Ex: meu@email.com"
              />
            </Field>

            <Field
              label="Fuso horário"
              invalid={!!formCreateEstablishment.formState.errors.timezone}
              errorText={
                formCreateEstablishment.formState.errors.timezone?.message
              }
            >
              <InputField
                {...formCreateEstablishment.register('timezone')}
                placeholder="Ex: America/Sao_Paulo"
              />
            </Field>

            <Field
              label="Descrição do estabelecimento"
              optionalText="*"
              gridColumn={{
                base: 'span 1',
                md: 'span 2',
              }}
              invalid={!!formCreateEstablishment.formState.errors.description}
              errorText={
                formCreateEstablishment.formState.errors.description?.message
              }
            >
              <InputField
                {...formCreateEstablishment.register('description')}
                placeholder="Ex: Meu estabelecimento é especializado em..."
              />
            </Field>

            <Field
              label="URL da página do estabelecimento"
              invalid={Boolean(
                formCreateEstablishment.formState.errors.websiteUrl,
              )}
              errorText={
                formCreateEstablishment.formState.errors.websiteUrl?.message
              }
              helperText="Opcional. Digite apenas o caminho da página; o domínio ao lado será incluído ao salvar."
            >
              <Group w="full" gap="2" alignItems="center">
                <InputGroup
                  startAddon={env.VITE_CUSTOMER_AREA_URL}
                  startAddonProps={{
                    variant: 'subtle',
                    size: 'sm',
                    roundedTopLeft: 'xl',
                    roundedBottomLeft: 'xl',
                    bg: {
                      _light: 'gray.300',
                      _dark: 'blackAlpha.500',
                    },
                  }}
                >
                  <InputField
                    {...formCreateEstablishment.register('websiteUrl')}
                    type="text"
                    placeholder="/seu-estabelecimento"
                    autoComplete="off"
                    maxLength={ESTABLISHMENT_WEBSITE_PATH_MAX_LENGTH}
                  />
                </InputGroup>

                <Button
                  size="2xs"
                  rounded="lg"
                  variant="surface"
                  colorPalette="primary"
                  onClick={handleGenerateUrlCreateEstablishment}
                >
                  Gerar URL
                </Button>
              </Group>
            </Field>

            <FormTelephoneEstablishment />

            <GridItem
              colSpan={{
                base: 1,
                md: 3,
              }}
              placeSelf={{
                base: 'center',
                md: 'end',
              }}
            >
              <Button
                type="submit"
                size="sm"
                rounded="lg"
                w="fit"
                colorPalette="brand"
                loading={isPendingCreateEstablishment}
              >
                Cadastrar estabelecimento
              </Button>
            </GridItem>
          </SimpleGrid>
        </chakra.form>
      </FormProvider>
    </Card.Root>
  )
}

export default FormCreateEstablishmentPage
