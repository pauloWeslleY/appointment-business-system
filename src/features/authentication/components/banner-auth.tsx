import {
  Box,
  Button,
  defineStyle,
  Flex,
  For,
  HStack,
  Icon,
  Stack,
  type StackProps,
  Text,
  Timeline,
} from '@chakra-ui/react'
import { Link } from '@tanstack/react-router'
import { ArrowLeftIcon } from 'lucide-react'

import { getLandingHref } from '@/shared/config/site-domains'

import AppointmentDemoBannerAuth from './appointment-demo-banner-auth'
import ItemContentAuthLayout from './item-content-auth-layout'

const colorTextCss = defineStyle({
  color: {
    _light: 'navy.800',
    _dark: 'sea.100',
  },
})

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
      {/* Logo and system name */}
      <HStack justify="flex-end" w="full">
        <Button
          asChild
          variant="plain"
          size="xs"
          rounded="xl"
          transition="all 0.2s ease-in-out"
          bg={{
            _light: 'slate.300/40',
            _dark: 'navy.900/20',
          }}
          color={{
            _light: 'navy.700',
            _dark: 'slate.200',
          }}
          _hover={{
            color: {
              _light: 'navy.500',
              _dark: 'sea.500',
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
        flexDir="column"
        justify="space-between"
        h={{
          base: 'auto',
          xl: 'full',
        }}
      >
        <Box spaceY="4" maxW="xl">
          <Text
            as="h1"
            fontSize={{
              base: '2xl',
              xl: '4xl',
              ['2xl']: '5xl',
            }}
            fontWeight="extrabold"
            fontFamily="heading"
            lineHeight="shorter"
            letterSpacing="wider"
            {...colorTextCss}
          >
            Sua agenda, seus clientes e seu negócio{' '}
            <Text
              as="span"
              color={{
                _light: 'sea.800',
                _dark: 'sea.600',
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
            {...colorTextCss}
          >
            Organize horários, clientes e serviços com facilidade e faça o seu
            negócio crescer.
          </Text>
        </Box>

        <Timeline.Root placeSelf="center" size="xl">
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
        </Timeline.Root>

        <AppointmentDemoBannerAuth />
      </Flex>
    </Stack>
  )
}

export default BannerAuth
