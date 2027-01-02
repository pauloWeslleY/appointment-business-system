import {
  Alert,
  Button,
  chakra,
  Flex,
  GridItem,
  HStack,
  Icon,
  IconButton,
  InputGroup,
  Portal,
  Select,
  SimpleGrid,
  Skeleton,
} from '@chakra-ui/react'
import { CopyIcon, SaveIcon } from 'lucide-react'
import { Controller, FormProvider } from 'react-hook-form'

import InputField from '@/components/input-field'
import { Field } from '@/components/ui/field'
import { env } from '@/shared/config/env'
import {
  contentCss,
  inputFieldCss,
  menuItemCss,
} from '@/theme/styles/global-styles'

import FormTelephoneEstablishment from '../components/form-telephone-establishment'
import { ESTABLISHMENT_WEBSITE_PATH_MAX_LENGTH } from '../constants/establishment-website'
import { loadSelectStatusUpdateEstablishment } from '../constants/options-status-establishment'
import { useFormUpdateEstablishment } from '../hooks/use-form-update-establishment'

interface FormUpdateEstablishmentPageProps {
  establishmentSlug: string
}

const FormUpdateEstablishmentPage = ({
  establishmentSlug,
}: FormUpdateEstablishmentPageProps) => {
  const {
    establishmentDetailsError,
    isLoadingEstablishment,
    isPendingUpdateEstablishment,
    formUpdateEstablishment,
    handleUpdateEstablishment,
    copyEstablishmentWebsiteUrl,
    fillWebsitePathFromEstablishmentSlug,
  } = useFormUpdateEstablishment(establishmentSlug)

  if (isLoadingEstablishment) {
    return (
      <Skeleton
        h="340px"
        w="full"
        rounded="lg"
        bg={{
          _light: 'gray.100',
          _dark: 'gray.600',
        }}
      />
    )
  }

  if (establishmentDetailsError) {
    return (
      <Alert.Root status="error" variant="surface" rounded="lg">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>
            Não foi possível carregar o estabelecimento.
          </Alert.Title>
          <Alert.Description>
            {establishmentDetailsError.message}
          </Alert.Description>
        </Alert.Content>
      </Alert.Root>
    )
  }

  return (
    <FormProvider {...formUpdateEstablishment}>
      <chakra.form
        w="full"
        onSubmit={formUpdateEstablishment.handleSubmit(
          handleUpdateEstablishment,
        )}
      >
        <SimpleGrid columns={{ base: 1, xl: 5 }} gap="4" w="full">
          <HStack
            gridColumn={{
              base: 'span 1',
              xl: 'span 3',
            }}
            gap="4"
          >
            <Field
              label="Nome"
              invalid={!!formUpdateEstablishment.formState.errors.name}
              errorText={formUpdateEstablishment.formState.errors.name?.message}
            >
              <InputField
                {...formUpdateEstablishment.register('name')}
                placeholder="Ex: Estabelecimento XYZ"
              />
            </Field>

            <Field
              label="E-mail"
              invalid={!!formUpdateEstablishment.formState.errors.email}
              errorText={
                formUpdateEstablishment.formState.errors.email?.message
              }
            >
              <InputField
                {...formUpdateEstablishment.register('email')}
                placeholder="Ex: email@dominio.com"
              />
            </Field>
          </HStack>

          <GridItem
            colSpan={{
              base: 1,
              xl: 2,
            }}
            display="flex"
            flexDirection={{
              base: 'column',
              md: 'row',
            }}
            gap="4"
          >
            <Field
              label="Fuso horário"
              invalid={!!formUpdateEstablishment.formState.errors.timezone}
              errorText={
                formUpdateEstablishment.formState.errors.timezone?.message
              }
            >
              <InputField
                {...formUpdateEstablishment.register('timezone')}
                placeholder="Ex: America/Sao_Paulo"
              />
            </Field>

            <Controller
              control={formUpdateEstablishment.control}
              name="status"
              render={({ field }) => (
                <Field
                  label="Status"
                  invalid={Boolean(
                    formUpdateEstablishment.formState.errors.status,
                  )}
                  errorText={
                    formUpdateEstablishment.formState.errors.status?.message
                  }
                >
                  <Select.Root
                    w="full"
                    size="sm"
                    variant="subtle"
                    collection={loadSelectStatusUpdateEstablishment}
                    value={field.value}
                    onValueChange={(e) => field.onChange(e.value)}
                  >
                    <Select.HiddenSelect />
                    <Select.Control>
                      <Select.Trigger {...inputFieldCss}>
                        <Select.ValueText placeholder="Selecione o horário" />
                      </Select.Trigger>
                      <Select.IndicatorGroup>
                        <Select.Indicator />
                      </Select.IndicatorGroup>
                    </Select.Control>
                    <Portal>
                      <Select.Positioner>
                        <Select.Content css={contentCss}>
                          {loadSelectStatusUpdateEstablishment.items.map(
                            (status) => (
                              <Select.Item
                                key={status.value}
                                item={status}
                                {...menuItemCss}
                              >
                                {status.label}
                                <Select.ItemIndicator />
                              </Select.Item>
                            ),
                          )}
                        </Select.Content>
                      </Select.Positioner>
                    </Portal>
                  </Select.Root>
                </Field>
              )}
            />
          </GridItem>

          <Field
            label="Descrição"
            gridColumn={{
              base: 'span 1',
              xl: 'span 2',
            }}
            invalid={!!formUpdateEstablishment.formState.errors.description}
            errorText={
              formUpdateEstablishment.formState.errors.description?.message
            }
          >
            <InputField
              {...formUpdateEstablishment.register('description')}
              placeholder="Ex: Estabelecimento XYZ LTDA......"
            />
          </Field>

          <Flex
            flexDir={{
              base: 'column',
              md: 'row',
            }}
            gridColumn={{
              base: 'span 1',
              xl: 'span 3',
            }}
            align="center"
            gap="2"
          >
            <Field
              label="URL da página do estabelecimento"
              invalid={Boolean(
                formUpdateEstablishment.formState.errors.websiteUrl,
              )}
              errorText={
                formUpdateEstablishment.formState.errors.websiteUrl?.message
              }
              helperText="Digite apenas o caminho; o domínio será incluído ao salvar. Deixe em branco para remover."
            >
              <InputGroup
                startAddon={env.VITE_CUSTOMER_AREA_URL}
                startAddonProps={{
                  variant: 'subtle',
                  size: 'sm',
                  roundedTopLeft: 'xl',
                  roundedBottomLeft: 'xl',
                  bg: {
                    _light: 'slate.200',
                    _dark: 'slate.800',
                  },
                }}
                endElement={
                  <IconButton
                    size="xs"
                    rounded="lg"
                    variant="ghost"
                    onClick={copyEstablishmentWebsiteUrl}
                  >
                    <Icon as={CopyIcon} boxSize="4" />
                  </IconButton>
                }
              >
                <InputField
                  {...formUpdateEstablishment.register('websiteUrl')}
                  placeholder="/seu-estabelecimento"
                  autoComplete="off"
                  maxLength={ESTABLISHMENT_WEBSITE_PATH_MAX_LENGTH}
                />
              </InputGroup>
            </Field>

            <Button
              variant="surface"
              colorPalette="primary"
              rounded="lg"
              mt="1"
              size="xs"
              w={{ base: 'full', md: 'auto' }}
              onClick={fillWebsitePathFromEstablishmentSlug}
            >
              Utilizar slug
            </Button>
          </Flex>

          <FormTelephoneEstablishment />

          <GridItem
            gridColumn="1 / -1"
            placeSelf={{
              md: 'flex-end',
            }}
          >
            <Button
              type="submit"
              size="sm"
              rounded="lg"
              w={{
                base: 'full',
                lg: 'fit',
              }}
              colorPalette="brand"
              loading={isPendingUpdateEstablishment}
            >
              <Icon as={SaveIcon} boxSize="5" />
              Salvar estabelecimento
            </Button>
          </GridItem>
        </SimpleGrid>
      </chakra.form>
    </FormProvider>
  )
}

export default FormUpdateEstablishmentPage
