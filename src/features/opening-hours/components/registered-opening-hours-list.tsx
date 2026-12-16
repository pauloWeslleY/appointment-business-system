import {
  Alert,
  Box,
  Button,
  Card,
  EmptyState,
  Flex,
  For,
  HStack,
  Icon,
  IconButton,
  Skeleton,
  Stack,
  Text,
} from '@chakra-ui/react'
import { Clock2Icon, TrashIcon } from 'lucide-react'

import { weekDaysLabels } from '@/shared/utils/create-list-weekdays'
import { cardSectionCss } from '@/theme/styles/global-styles'

import { mapLabelOpeningHoursIntervals } from '../helpers/map-label-weekday'
import { useRegisteredOpeningHours } from '../hooks/use-registered-opening-hours'
import DialogDeleteOpeningHours from './dialog-delete-opening-hours'

interface RegisteredOpeningHoursListProps {
  establishmentId?: string
}

const RegisteredOpeningHoursList = ({
  establishmentId,
}: RegisteredOpeningHoursListProps) => {
  const {
    registeredOpeningHours,
    registeredOpeningHoursError,
    isLoadingRegisteredOpeningHours,
    hasRegisteredOpeningHoursItems,
    hasNoRegisteredOpeningHoursItems,
    isDeleteRegisteredOpeningHoursDialogOpen,
    registeredOpeningHoursIdToDelete,
    retryRegisteredOpeningHours,
    openDeleteRegisteredOpeningHours,
    changeDeleteRegisteredOpeningHoursDialog,
  } = useRegisteredOpeningHours(establishmentId)

  return (
    <Card.Root variant="outline" {...cardSectionCss}>
      <Card.Header px="0" pt="0" mb="4">
        <Card.Title>Horários cadastrados</Card.Title>
        <Card.Description>
          Confira os dias cadastrados e exclua os que estiverem incorretos.
        </Card.Description>
      </Card.Header>

      {registeredOpeningHoursError && (
        <Alert.Root status="error" rounded="lg">
          <Alert.Indicator />
          <Alert.Title>{registeredOpeningHoursError.message}</Alert.Title>
          <Button rounded="lg" size="sm" onClick={retryRegisteredOpeningHours}>
            Tentar novamente
          </Button>
        </Alert.Root>
      )}

      {isLoadingRegisteredOpeningHours && (
        <Stack gap="2" role="status" aria-label="Carregando horários">
          <For each={[1, 2, 3]}>
            {(skeletonItem) => (
              <Skeleton key={skeletonItem} height="14" rounded="xl" />
            )}
          </For>
        </Stack>
      )}

      {hasNoRegisteredOpeningHoursItems && (
        <EmptyState.Root size="sm">
          <EmptyState.Content>
            <EmptyState.Indicator>
              <Clock2Icon />
            </EmptyState.Indicator>
            <EmptyState.Title>Nenhum horário cadastrado</EmptyState.Title>
            <EmptyState.Description>
              Os horários cadastrados aparecerão aqui.
            </EmptyState.Description>
          </EmptyState.Content>
        </EmptyState.Root>
      )}

      {hasRegisteredOpeningHoursItems && (
        <Stack gap="2" role="list" aria-label="Horários cadastrados">
          <For each={registeredOpeningHours}>
            {(registeredOpeningHoursItem) => (
              <HStack
                key={registeredOpeningHoursItem.id}
                role="listitem"
                justify="space-between"
                gap="3"
                px="3"
                py="2"
                rounded="xl"
                borderWidth="1px"
                borderColor={{ _light: 'gray.200', _dark: 'secondary.500/20' }}
              >
                <HStack gap="3" minW="0">
                  <Flex
                    p="2"
                    rounded="lg"
                    bg={{ _light: 'primary.200/60', _dark: 'primary.500/80' }}
                  >
                    <Icon
                      as={Clock2Icon}
                      boxSize="4"
                      color={{ _light: 'primary.400', _dark: 'primary.200' }}
                    />
                  </Flex>

                  <Box minW="0">
                    <Text fontWeight="medium">
                      {weekDaysLabels[registeredOpeningHoursItem.day]}
                    </Text>
                    <Text fontSize="sm" color="fg.muted">
                      {mapLabelOpeningHoursIntervals(
                        registeredOpeningHoursItem.intervals,
                      )}
                    </Text>
                  </Box>
                </HStack>

                <IconButton
                  size="xs"
                  rounded="full"
                  variant="ghost"
                  colorPalette="red"
                  aria-label={`Excluir horário de ${weekDaysLabels[registeredOpeningHoursItem.day]}`}
                  onClick={() =>
                    openDeleteRegisteredOpeningHours(registeredOpeningHoursItem)
                  }
                >
                  <TrashIcon />
                </IconButton>
              </HStack>
            )}
          </For>
        </Stack>
      )}

      <DialogDeleteOpeningHours
        openingHoursId={registeredOpeningHoursIdToDelete}
        open={isDeleteRegisteredOpeningHoursDialogOpen}
        onOpen={changeDeleteRegisteredOpeningHoursDialog}
      />
    </Card.Root>
  )
}

export default RegisteredOpeningHoursList
