import {
  Box,
  Button,
  Flex,
  For,
  HStack,
  Icon,
  Stack,
  type StackProps,
  Text,
} from '@chakra-ui/react'
import { Link } from '@tanstack/react-router'
import { ArrowLeftIcon } from 'lucide-react'

import { getLandingHref } from '@/shared/config/site-domains'

import AppointmentDemoBannerAuth from './appointment-demo-banner-auth'
import { GeometricBackground } from './geometric-background'
import ItemContentAuthLayout from './item-content-auth-layout'

const BannerAuth = (props: StackProps) => {
  const landingHref = getLandingHref()

  return (
    <Stack
      {...props}
      backdropFilter="blur(16px) saturate(160%)"
      display={{
        base: 'none',
        xl: 'flex',
      }}
      bg={{
        _light: 'slate.200/40',
        _dark: 'navy.600/20',
      }}
      p={{
        base: '4',
        lg: '6',
        '2xl': '10',
      }}
      h="full"
      minH="2xl"
      overflow="hidden"
    >
      <GeometricBackground zIndex="-1" />

      {/* Logo and system name */}
      <HStack justify="flex-end" w="full">
        <Button
          asChild
          variant="plain"
          size="xs"
          transition="all 0.2s ease-in-out"
          color={{
            _light: 'navy.700',
            _dark: 'navy.100',
          }}
          _hover={{
            color: {
              _light: 'navy.900',
              _dark: 'navy.500',
            },
          }}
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
      <Flex
        h={{
          base: 'auto',
          xl: 'full',
        }}
        flexDir="column"
        justify="space-between"
      >
        <Box spaceY="4" maxW="xl">
          <Text
            as="h1"
            fontSize={{
              base: '2xl',
              lg: '5xl',
            }}
            fontWeight="extrabold"
            fontFamily="heading"
            lineHeight="shorter"
            letterSpacing="short"
            color="navy.700"
          >
            Sua agenda, seus clientes e seu negócio{' '}
            <Text
              as="span"
              color={{
                _light: 'sea.800',
                _dark: 'sea.100',
              }}
            >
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

        <AppointmentDemoBannerAuth />

        <Box
          w="full"
          display="grid"
          gridTemplateColumns="repeat(auto-fit, minmax(min(300px, 100%), 1fr))"
          alignSelf="flex-end"
          gap={{
            base: '2',
            '2xl': '6',
          }}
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
