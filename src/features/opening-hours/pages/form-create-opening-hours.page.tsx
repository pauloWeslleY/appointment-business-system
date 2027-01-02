import { Alert, Button, Card, chakra, HStack, Stack } from '@chakra-ui/react'

import { cardSectionCss } from '@/theme/styles/global-styles'

import FormOpeningHoursFields from '../components/form-opening-hours-fields'
import { useFormCreateOpeningHours } from '../hooks/use-form-create-opening-hours'

interface FormCreateOpeningHoursPageProps {
  establishmentId?: string
  onSaved?: () => void
  onSkip?: () => void
}

const FormCreateOpeningHoursPage = ({
  establishmentId,
  onSaved,
  onSkip,
}: FormCreateOpeningHoursPageProps) => {
  const {
    formCreateOpeningHours,
    createOpeningHoursError,
    isPendingCreateOpeningHours,
    handleCreateOpeningHours,
    handleCreateMultipleOpeningHours,
  } = useFormCreateOpeningHours(establishmentId, onSaved)

  return (
    <Card.Root variant="outline" {...cardSectionCss}>
      <Card.Header px="0" pt="0" mb="4">
        <Card.Title>Cadastro de Horário de Funcionamento</Card.Title>
        <Card.Description>
          Dados do horário de funcionamento vinculados ao estabelecimento.
        </Card.Description>
      </Card.Header>

      <chakra.form
        onSubmit={formCreateOpeningHours.handleSubmit(handleCreateOpeningHours)}
      >
        <Stack gap="4">
          <chakra.fieldset
            disabled={isPendingCreateOpeningHours}
            border="0"
            p="0"
            m="0"
            minW="0"
          >
            <FormOpeningHoursFields form={formCreateOpeningHours} />
          </chakra.fieldset>

          <HStack justify="flex-end" gap="2">
            {onSkip && (
              <Button
                size="sm"
                rounded="lg"
                colorPalette="red"
                variant="ghost"
                onClick={onSkip}
              >
                Continuar depois
              </Button>
            )}

            <Button
              type="button"
              size="sm"
              rounded="lg"
              colorPalette="emerald"
              loading={isPendingCreateOpeningHours}
              onClick={handleCreateMultipleOpeningHours}
            >
              Cadastrar todos os horários
            </Button>

            <Button
              type="submit"
              size="sm"
              rounded="lg"
              colorPalette="brand"
              loading={isPendingCreateOpeningHours}
            >
              Cadastrar horário de funcionamento
            </Button>
          </HStack>
        </Stack>
      </chakra.form>

      {createOpeningHoursError && (
        <Alert.Root status="error" variant="subtle" rounded="xl" mt="4">
          <Alert.Indicator />
          <Alert.Title>{createOpeningHoursError.message}</Alert.Title>
        </Alert.Root>
      )}
    </Card.Root>
  )
}

export default FormCreateOpeningHoursPage
