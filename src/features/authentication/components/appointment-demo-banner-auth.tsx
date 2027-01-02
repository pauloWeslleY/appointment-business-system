import { Badge, Box, Flex, For, HStack, Stack, Text } from '@chakra-ui/react'

import { getBadgeAppointmentColor } from '@/features/appointment/constants/get-badge-appointment-color'
import {
  AppointmentStatus,
  appointmentStatusLabel,
} from '@/features/appointment/types/appointment-status.type'

const AppointmentDemoBannerAuth = () => {
  return (
    <Box
      p="4"
      spaceY="4"
      rounded="2xl"
      borderWidth="1px"
      borderColor={{
        _light: 'slate.500/20',
        _dark: 'slate.200/10',
      }}
      bg={{
        _light: 'whiteAlpha.900',
        _dark: 'primary.600',
      }}
    >
      <HStack justify="space-between" w="full">
        <div>
          <Text
            fontWeight="normal"
            fontSize="sm"
            lineHeight="short"
            letterSpacing="wider"
            color={{
              _light: 'gray.500',
              _dark: 'gray.400',
            }}
          >
            Hoje • quinta, 19 nov
          </Text>
          <Text
            fontWeight="medium"
            fontSize="lg"
            lineHeight="short"
            letterSpacing="wider"
            color={{
              _light: 'slate.800',
              _dark: 'slate.200',
            }}
          >
            Próximos atendimentos
          </Text>
        </div>

        <Badge size="sm" variant="subtle" rounded="full" colorPalette="green">
          3 hoje
        </Badge>
      </HStack>

      <Stack
        direction={{
          base: 'column',
          md: 'row',
        }}
        align="flex-start"
        w="full"
      >
        <For
          each={[
            {
              appointmentTime: '09:30',
              service: 'Corte de cabelo',
              status: AppointmentStatus.CONFIRMED,
            },
            {
              appointmentTime: '11:00',
              service: 'Barba navalhada',
              status: AppointmentStatus.PENDING,
            },
            {
              appointmentTime: '14:00',
              service: 'Corte + Barba',
              status: AppointmentStatus.CONFIRMED,
            },
          ]}
        >
          {(item, index) => (
            <HStack
              key={index}
              justify="space-between"
              w="full"
              rounded="lg"
              py="2"
              px="1.5"
              bg={{
                _light: 'primary.100/30',
                _dark: 'primary.800/20',
              }}
              borderWidth="1px"
              borderColor={{
                _light: 'primary.100/50',
                _dark: 'primary.700/20',
              }}
            >
              <Flex flexDir="column" align="flex-start">
                <Text
                  fontWeight="medium"
                  fontSize="lg"
                  lineHeight="short"
                  letterSpacing="wider"
                  color={{
                    _light: 'gray.800',
                    _dark: 'gray.400',
                  }}
                  w="20"
                >
                  {item.appointmentTime}
                </Text>
                <Text
                  color={{
                    _light: 'sea.600',
                    _dark: 'sea.300',
                  }}
                  fontSize={{
                    base: 'sm',
                  }}
                >
                  {item.service}
                </Text>
              </Flex>

              <Badge
                size="sm"
                variant="subtle"
                rounded="full"
                alignSelf="flex-start"
                colorPalette={getBadgeAppointmentColor[item.status]}
              >
                {appointmentStatusLabel[item.status]}
              </Badge>
            </HStack>
          )}
        </For>
      </Stack>
    </Box>
  )
}

export default AppointmentDemoBannerAuth
