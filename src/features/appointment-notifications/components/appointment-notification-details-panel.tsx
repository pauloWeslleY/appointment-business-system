import { Card, EmptyState, VStack } from '@chakra-ui/react'
import { MousePointerClickIcon } from 'lucide-react'

import { cardSectionCss } from '@/theme/styles/global-styles'

import { useAppointmentNotificationsSearch } from '../hooks/use-appointment-notifications-search'
import AppointmentNotificationDetailsContent from './appointment-notification-details-content'

interface AppointmentNotificationDetailsPanelProps {
  establishmentId: string
  establishmentSlug?: string
}

const AppointmentNotificationDetailsPanel = ({
  establishmentId,
  establishmentSlug,
}: AppointmentNotificationDetailsPanelProps) => {
  const { hasSelectedAppointmentNotification } =
    useAppointmentNotificationsSearch()

  return (
    <Card.Root variant="outline" css={cardSectionCss} h="full">
      <Card.Body>
        {hasSelectedAppointmentNotification ? (
          <AppointmentNotificationDetailsContent
            establishmentId={establishmentId}
            establishmentSlug={establishmentSlug}
          />
        ) : (
          <EmptyState.Root>
            <EmptyState.Content>
              <EmptyState.Indicator>
                <MousePointerClickIcon />
              </EmptyState.Indicator>
              <VStack textAlign="center">
                <EmptyState.Title>
                  Selecione uma notificação para ver os detalhes
                </EmptyState.Title>
                <EmptyState.Description>
                  Escolha um item da lista para conferir horários, cliente e
                  ações disponíveis.
                </EmptyState.Description>
              </VStack>
            </EmptyState.Content>
          </EmptyState.Root>
        )}
      </Card.Body>
    </Card.Root>
  )
}

export default AppointmentNotificationDetailsPanel
