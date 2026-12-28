import { Alert, Button, EmptyState, Icon, VStack } from '@chakra-ui/react'
import { Link } from '@tanstack/react-router'
import { MapPinIcon } from 'lucide-react'

import Loader from '@/components/loader'
import FormUpdateAddressPage from '@/features/address/pages/form-update-address.page'
import type { GetMeContextResponse } from '@/features/members/types/member-response.type'

import { useEstablishmentAddress } from '../hooks/use-establishment-address'

interface FormUpdateEstablishmentAddressPageProps {
  establishmentSlug: string
  member: Pick<GetMeContextResponse, 'user' | 'organization'>
}

const FormUpdateEstablishmentAddressPage = ({
  establishmentSlug,
  member,
}: FormUpdateEstablishmentAddressPageProps) => {
  const {
    establishment,
    establishmentDetailsError,
    establishmentAddressError,
    establishmentAddress,
    isLoadingEstablishmentAddressForm,
    retryEstablishmentAddress,
    retryEstablishmentDetails,
  } = useEstablishmentAddress(establishmentSlug, member)

  if (isLoadingEstablishmentAddressForm || !establishment) {
    return <Loader h="28" message="Carregando endereço..." />
  }

  if (establishmentDetailsError || establishmentAddressError) {
    return (
      <Alert.Root role="alert" rounded="lg" status="error" variant="surface">
        <Alert.Indicator />

        <Alert.Content>
          <Alert.Title>Erro ao carregar dados</Alert.Title>
          <Alert.Description>
            Não foi possível carregar os dados do estabelecimento.
            <br />
            {establishmentDetailsError &&
              `Erro: ${establishmentDetailsError.message}`}
            <br />
            {establishmentAddressError &&
              `Erro: ${establishmentAddressError.message}`}
          </Alert.Description>
        </Alert.Content>

        <Button rounded="lg" onClick={retryEstablishmentDetails}>
          Tentar novamente
        </Button>

        {establishmentAddressError && (
          <Button rounded="lg" onClick={retryEstablishmentAddress}>
            Tentar novamente
          </Button>
        )}
      </Alert.Root>
    )
  }

  return establishmentAddress ? (
    <FormUpdateAddressPage address={establishmentAddress} mt="4" />
  ) : (
    <EmptyState.Root>
      <EmptyState.Content>
        <EmptyState.Indicator>
          <Icon as={MapPinIcon} color="orange.500" />
        </EmptyState.Indicator>
        <VStack textAlign="center">
          <EmptyState.Title>Endereço não encontrado</EmptyState.Title>
          <EmptyState.Description>
            Este estabelecimento não possui endereço cadastrado.
          </EmptyState.Description>
        </VStack>

        <Button asChild rounded="lg">
          <Link
            to="/dashboard/$slug/address"
            params={{
              slug: establishmentSlug,
            }}
          >
            Cadastrar endereço
          </Link>
        </Button>
      </EmptyState.Content>
    </EmptyState.Root>
  )
}

export default FormUpdateEstablishmentAddressPage
