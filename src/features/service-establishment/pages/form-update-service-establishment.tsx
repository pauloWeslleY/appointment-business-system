import {
  Alert,
  AspectRatio,
  Button,
  chakra,
  Grid,
  Icon,
  Image,
  SimpleGrid,
  Spinner,
} from '@chakra-ui/react'
import { getRouteApi } from '@tanstack/react-router'
import { SaveIcon } from 'lucide-react'
import { FormProvider } from 'react-hook-form'

import FieldsServiceEstablishment from '../components/fields-service-establishment'
import UploadImageServiceEstablishment from '../components/upload-image-service-establishment'
import { useFormUpdateServiceEstablishment } from '../hooks/use-form-update-service-establishment'

const serviceEstablishmentPageRoute = getRouteApi(
  '/_app/_authenticated/dashboard/$slug/services/_pages/$serviceEstablishmentId',
)

const FormUpdateServiceEstablishment = () => {
  const serviceEstablishment = serviceEstablishmentPageRoute.useLoaderData()
  const {
    formUpdateServiceEstablishment,
    isPendingServiceEstablishment,
    onSubmitUpdateServiceEstablishment,
  } = useFormUpdateServiceEstablishment(serviceEstablishment)

  return (
    <chakra.form
      noValidate
      w="full"
      display="flex"
      flexDirection="column"
      gap="4"
      onSubmit={formUpdateServiceEstablishment.handleSubmit(
        onSubmitUpdateServiceEstablishment,
      )}
    >
      <SimpleGrid columns={{ base: 1, md: 2 }} gap="4" w="full">
        <FormProvider {...formUpdateServiceEstablishment}>
          <FieldsServiceEstablishment />

          <Grid
            gap="2"
            templateColumns={{
              base: '1fr',
              md: serviceEstablishment.imageUrl ? 'repeat(2, 1fr)' : '1fr',
            }}
          >
            {serviceEstablishment.imageUrl && (
              <AspectRatio
                order="1"
                maxW="400px"
                ratio={4 / 3}
                rounded="xl"
                borderWidth="2px"
                borderColor={{ _light: 'gray.300', _dark: 'secondary.400/20' }}
              >
                <Image
                  src={serviceEstablishment.imageUrl}
                  alt={`Imagem atual do serviço ${serviceEstablishment.name}`}
                  objectFit="cover"
                  rounded="xl"
                />
              </AspectRatio>
            )}

            <UploadImageServiceEstablishment />
          </Grid>
        </FormProvider>
      </SimpleGrid>

      <Button
        type="submit"
        size="sm"
        rounded="lg"
        w="fit"
        alignSelf="flex-end"
        colorPalette="brand"
        loading={isPendingServiceEstablishment}
      >
        <Icon as={SaveIcon} boxSize="5" />
        Salvar alterações
      </Button>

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
          <Alert.Title>Atualizando serviço...</Alert.Title>
        </Alert.Root>
      )}
    </chakra.form>
  )
}

export default FormUpdateServiceEstablishment
