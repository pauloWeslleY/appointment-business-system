import { Box, Button, Stack, Text } from '@chakra-ui/react'
import { Link } from '@tanstack/react-router'

import Logotipo from '@/components/logotipo'
import { getLandingHref } from '@/shared/config/site-domains'

interface FormHeaderAuthenticationProps {
  title: string
  description: string
}

const FormHeaderAuthentication = ({
  title,
  description,
}: FormHeaderAuthenticationProps) => {
  return (
    <Stack gap={{ base: '4', md: '8' }}>
      <Box asChild w="fit">
        <Link to="/">
          <div>
            <Logotipo
              variant="horizontal"
              w="38"
              h="14"
              objectFit="contain"
              flexShrink="0"
            />
          </div>
        </Link>
      </Box>

      <div>
        <Text
          as="h2"
          fontSize={{
            base: '2xl',
            md: '3xl',
          }}
          fontWeight="semibold"
          color={{
            _light: 'navy.800',
            _dark: 'sea.400',
          }}
        >
          {title}
        </Text>
        <Text
          color={{
            _light: 'gray.500',
            _dark: 'gray.400',
          }}
        >
          {description}
        </Text>

        <Button
          asChild
          variant="plain"
          display={{
            base: 'inline-flex',
            md: 'none',
          }}
          size="xs"
          px="0"
          transition="colors"
          color={{
            _light: 'sea.700',
            _dark: 'sea.100',
          }}
          _hover={{
            color: {
              _light: 'sea.900',
              _dark: 'sea.500',
            },
          }}
        >
          <Link to={getLandingHref()}>Voltar para o site</Link>
        </Button>
      </div>
    </Stack>
  )
}

export default FormHeaderAuthentication
