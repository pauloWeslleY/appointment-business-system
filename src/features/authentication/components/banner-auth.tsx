import {
  Badge,
  Box,
  Button,
  Flex,
  For,
  HStack,
  Icon,
  Stack,
  type StackProps,
  Text,
  VStack,
} from '@chakra-ui/react'
import { Link } from '@tanstack/react-router'
import { ArrowLeftIcon } from 'lucide-react'

import Logotipo from '@/components/logotipo'
import { getBadgeAppointmentColor } from '@/features/appointment/constants/get-badge-appointment-color'
import {
  AppointmentStatus,
  appointmentStatusLabel,
} from '@/features/appointment/types/appointment-status.type'
import { getLandingHref } from '@/shared/config/site-domains'

import { GeometricBackground } from './geometric-background'
import ItemContentAuthLayout from './item-content-auth-layout'

const BannerAuth = (props: StackProps) => {
  const landingHref = getLandingHref()

  return (
    <Stack
      {...props}
      display={{ base: 'none', xl: 'flex' }}
      gap={{ base: '4', lg: '12' }}
      backdropFilter="blur(16px) saturate(160%)"
      bg={{ _light: 'slate.200/40', _dark: 'navy.600/20' }}
      p="10"
      h="full"
      minH="2xl"
      overflow="hidden"
    >
      <GeometricBackground zIndex="-1" />

      {/* Logo and system name */}
      <HStack justify="space-between" w="full">
        <Flex asChild px="4" py="5" justify="flex-start" w="fit">
          <Link to={landingHref}>
            <Logotipo
              variant="horizontal"
              w="38"
              h="14"
              objectFit="contain"
              flexShrink="0"
            />
          </Link>
        </Flex>

        <Button
          asChild
          variant="plain"
          size="xs"
          transition="all 0.2s ease-in-out"
          color={{ _light: 'navy.700', _dark: 'navy.100' }}
          _hover={{ color: { _light: 'navy.900', _dark: 'navy.500' } }}
          className="group"
        >
          <Link to={landingHref}>
            <Icon
              as={ArrowLeftIcon}
              _groupHover={{ transform: 'translateX(-2px)' }}
            />
            Voltar para o site
          </Link>
        </Button>
      </HStack>

      {/* Main content: heading, description, and features list */}
      <Flex flexDir="column" gap={{ base: '2', lg: '20' }} h="full">
        <Box spaceY="4" maxW="xl" flex="1">
          <Text
            as="h1"
            fontSize={{ base: '2xl', lg: '5xl' }}
            fontWeight="extrabold"
            fontFamily="heading"
            lineHeight="shorter"
            letterSpacing="short"
            color="navy.700"
          >
            Sua agenda, seus clientes e seu negócio{' '}
            <Text as="span" color={{ _light: 'sea.800', _dark: 'sea.100' }}>
              em um só lugar.
            </Text>
          </Text>

          <Text
            fontWeight="medium"
            fontSize="lg"
            lineHeight="short"
            letterSpacing="wider"
            color="navy.700"
          >
            Organize horários, clientes e serviços com facilidade e faça o seu
            negócio crescer.
          </Text>
        </Box>

        <Box
          p="4"
          spaceY="4"
          rounded="2xl"
          shadow="shape"
          borderWidth="1px"
          borderColor={{ base: 'slate.500/20', _dark: 'slate.200/10' }}
          bg={{ base: 'whiteAlpha.300', _dark: 'slate.700/60' }}
        >
          <HStack justify="space-between" w="full">
            <div>
              <Text
                fontWeight="normal"
                fontSize="sm"
                lineHeight="short"
                letterSpacing="wider"
                color={{ _light: 'gray.500', _dark: 'secondary.600' }}
              >
                Hoje • quinta, 19 nov
              </Text>
              <Text
                fontWeight="medium"
                fontSize="lg"
                lineHeight="short"
                letterSpacing="wider"
                color="gray.fg"
              >
                Próximos atendimentos
              </Text>
            </div>

            <Badge
              size="sm"
              variant="subtle"
              rounded="full"
              colorPalette="green"
            >
              3 hoje
            </Badge>
          </HStack>

          <VStack align="flex-start" w="full">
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
                  bg={{ _light: 'primary.100/30', _dark: 'primary.800/20' }}
                  borderWidth="1px"
                  borderColor={{
                    _light: 'primary.100/50',
                    _dark: 'primary.700/20',
                  }}
                >
                  <Flex align="center" gap="4">
                    <Text
                      fontWeight="medium"
                      fontSize="lg"
                      lineHeight="short"
                      letterSpacing="wider"
                      color={{ _light: 'gray.800', _dark: 'gray.400' }}
                      w="20"
                    >
                      {item.appointmentTime}
                    </Text>
                    <Text color={{ _light: 'gray.600', _dark: 'gray.300' }}>
                      {item.service}
                    </Text>
                  </Flex>

                  <Badge
                    size="sm"
                    variant="subtle"
                    rounded="full"
                    colorPalette={getBadgeAppointmentColor[item.status]}
                  >
                    {appointmentStatusLabel[item.status]}
                  </Badge>
                </HStack>
              )}
            </For>
          </VStack>
        </Box>

        <Box
          w="full"
          display="grid"
          gridTemplateColumns="repeat(3, 1fr)"
          alignSelf="flex-end"
          gap={{ base: '2', lg: '6' }}
        >
          <For
            each={[
              {
                title: 'Agende seus clientes com facilidade',
                description: 'Interface simples e intuitiva para o dia a dia.',
              },
              {
                title: 'Acompanhe o desempenho do seu negócio',
                description:
                  'Monitore o crescimento e o desempenho do seu negócio.',
              },
              {
                title: 'Gerencie seus serviços de forma eficiente',
                description:
                  'Organize e administre seus serviços de maneira prática e eficaz.',
              },
            ]}
          >
            {(item, index) => (
              <ItemContentAuthLayout key={index} index={index} item={item} />
            )}
          </For>
        </Box>
      </Flex>
    </Stack>
  )
}

export default BannerAuth
