import {
  Alert,
  Badge,
  Box,
  Button,
  Flex,
  HStack,
  Icon,
  Text,
} from '@chakra-ui/react'
import { Link } from '@tanstack/react-router'
import { Crown } from 'lucide-react'

import { formattedDateAndHours } from '@/shared/utils/formatted-date'

import { Tooltip } from '../../ui/tooltip'
import { useCurrentPlain } from './use-current-plain'

interface CurrentPlanProps {
  expanded?: boolean
  onNavigate?: () => void
}

const CurrentPlan = ({ expanded = false, onNavigate }: CurrentPlanProps) => {
  const {
    collapsed,
    subscriptions,
    currentSubscription,
    isLoadingSubscription,
    hasSubscriptionError,
    isOnlyModeRead,
    currentPlan,
    planLabelCurrent,
  } = useCurrentPlain(expanded)

  if (isLoadingSubscription) {
    return null
  }

  if (hasSubscriptionError && !currentSubscription) {
    return (
      <Alert.Root status="warning" size="sm" title="Assinatura indisponível">
        <Alert.Indicator />
        {!collapsed && <Alert.Title>Assinatura indisponível</Alert.Title>}
      </Alert.Root>
    )
  }

  return (
    <Flex
      flexDir="column"
      align={collapsed ? 'center' : 'flex-start'}
      justify={collapsed ? 'center' : 'flex-start'}
      px={collapsed ? '8' : '2'}
      w="full"
      py="2"
      gap="2"
      rounded="xl"
      bg={{
        _light: 'navy.100',
        _dark: 'slate.900',
      }}
      borderWidth="1px"
      borderColor={{
        _light: 'gray.300',
        _dark: 'secondary.500/50',
      }}
    >
      <HStack gap={!collapsed ? '4' : '0'}>
        <Tooltip
          content={`Você está no Plano: ${planLabelCurrent}`}
          showArrow
          positioning={{
            placement: 'top-start',
          }}
        >
          <Flex
            p="2"
            rounded="lg"
            bg={{
              _light: 'yellow.300',
              _dark: 'yellow.800',
            }}
          >
            <Icon
              as={Crown}
              boxSize="4"
              color={{
                _light: 'yellow.800',
                _dark: 'yellow.300',
              }}
            />
          </Flex>
        </Tooltip>

        {!collapsed && (
          <Box spaceY="1">
            <Text
              as="span"
              fontSize="sm"
              color={{
                _light: 'gray.800',
                _dark: 'gray.200',
              }}
            >
              {planLabelCurrent}
            </Text>
            <HStack gap="2">
              <Text
                as="span"
                fontSize="xs"
                color={{
                  _light: 'gray.800',
                  _dark: 'gray.200',
                }}
              >
                Vencimento:
              </Text>
              <Tooltip
                content={`Status: ${currentPlan.status}`}
                showArrow
                positioning={{ placement: 'top-start' }}
              >
                <Badge
                  size="xs"
                  variant="subtle"
                  colorPalette={currentPlan.mapStatusColor}
                >
                  {formattedDateAndHours(
                    currentSubscription?.subscription?.paidUntil ?? null,
                  )}
                </Badge>
              </Tooltip>
            </HStack>
          </Box>
        )}
      </HStack>

      {!collapsed && (
        <>
          {isOnlyModeRead && (
            <Alert.Root
              status="warning"
              variant="surface"
              rounded="lg"
              size="sm"
            >
              <Alert.Indicator />
              <Alert.Title>Modo de leitura</Alert.Title>
            </Alert.Root>
          )}
        </>
      )}

      {subscriptions.canRead && (
        <>
          {!collapsed && (
            <Button
              asChild
              w="full"
              rounded="lg"
              colorPalette="grey"
              variant="surface"
              size="xs"
            >
              <Link to="/subscription" onClick={onNavigate}>
                Gerenciar plano
              </Link>
            </Button>
          )}
        </>
      )}
    </Flex>
  )
}

export default CurrentPlan
