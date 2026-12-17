import {
  Alert,
  Button,
  chakra,
  Fieldset,
  GridItem,
  SimpleGrid,
  Spinner,
} from '@chakra-ui/react'
import { FormProvider } from 'react-hook-form'

import FieldsServiceEstablishment from '../components/fields-service-establishment'
import UploadImageServiceEstablishment from '../components/upload-image-service-establishment'
import { useFormCreateServiceEstablishment } from '../hooks/use-form-create-service-establishment'

const FormCreateServiceEstablishment = () => {
  const {
    isPendingServiceEstablishment,
    formCreateServiceEstablishment,
    onSubmitCreateServiceEstablishment,
  } = useFormCreateServiceEstablishment()

  return (
    <FormProvider {...formCreateServiceEstablishment}>
      <chakra.form
        noValidate
        w="full"
        onSubmit={formCreateServiceEstablishment.handleSubmit(
          onSubmitCreateServiceEstablishment,
        )}
      >
        <Fieldset.Root disabled={isPendingServiceEstablishment}>
          <Fieldset.Legend>Cadastro de Serviço</Fieldset.Legend>

          <Fieldset.Content>
            <SimpleGrid
              columns={{
                base: 1,
                md: 2,
              }}
              gap="4"
              w="full"
            >
              <FieldsServiceEstablishment />

              <UploadImageServiceEstablishment />

              <GridItem
                colSpan={{
                  base: 1,
                  md: 2,
                }}
                placeSelf={{
                  base: 'center',
                  md: 'flex-end',
                }}
              >
                <Button
                  type="submit"
                  w="fit"
                  size="sm"
                  rounded="lg"
                  colorPalette="brand"
                  loading={isPendingServiceEstablishment}
                >
                  Cadastrar serviço
                </Button>
              </GridItem>
            </SimpleGrid>
          </Fieldset.Content>
        </Fieldset.Root>

        {isPendingServiceEstablishment && (
          <Alert.Root
            borderStartWidth="3px"
            borderStartColor="colorPalette.600"
            mt="2"
            role="status"
          >
            <Alert.Indicator>
              <Spinner size="sm" />
            </Alert.Indicator>
            <Alert.Title>Cadastrando serviço...</Alert.Title>
          </Alert.Root>
        )}
      </chakra.form>
    </FormProvider>
  )
}

export default FormCreateServiceEstablishment
