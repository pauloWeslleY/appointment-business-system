import { Button, HStack, Icon, Text } from '@chakra-ui/react'
import { Link, useLocation } from '@tanstack/react-router'
import { ChevronRightIcon } from 'lucide-react'
import { useMemo } from 'react'

interface FooterAuthLayoutInfoProps {
  text: string
  link: string
  buttonText: string
}

const PATH_AUTH = {
  LOGIN: '/login',
  REGISTER: '/register',
} as const

const FooterAuthLayout = () => {
  const { pathname } = useLocation()

  const footerAuthLayoutInfo = useMemo<FooterAuthLayoutInfoProps | null>(() => {
    const footer: Record<
      string,
      {
        text: string
        link: string
        buttonText: string
      }
    > = {
      [PATH_AUTH.LOGIN]: {
        text: 'Ainda não tem uma conta?',
        link: PATH_AUTH.REGISTER,
        buttonText: 'Cadastre-se agora',
      },
      [PATH_AUTH.REGISTER]: {
        text: 'Já tem uma conta?',
        link: PATH_AUTH.LOGIN,
        buttonText: 'Faça login',
      },
    }

    return footer[pathname] || null
  }, [pathname])

  if (!footerAuthLayoutInfo) {
    return null
  }

  return (
    <HStack
      w="full"
      align="center"
      flexWrap="wrap"
      justify="space-between"
      alignSelf="flex-start"
      fontSize="sm"
      px={{
        base: '4',
        lg: '6',
      }}
    >
      <Text>{footerAuthLayoutInfo.text}</Text>

      <Button
        rounded="lg"
        asChild
        variant="plain"
        size="sm"
        px="0"
        transition="colors"
        color={{
          _light: 'sea.600',
          _dark: 'sea.400',
        }}
        _hover={{
          color: {
            _light: 'sea.900',
            _dark: 'sea.700',
          },
        }}
      >
        <Link to={footerAuthLayoutInfo.link}>
          {footerAuthLayoutInfo.buttonText}
          <Icon as={ChevronRightIcon} boxSize="5" />
        </Link>
      </Button>
    </HStack>
  )
}

export default FooterAuthLayout
