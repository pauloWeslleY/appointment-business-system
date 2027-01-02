import {
  Button,
  Flex,
  Heading,
  Icon,
  Image,
  Stack,
  Text,
} from '@chakra-ui/react'
import { Link } from '@tanstack/react-router'
import { ArrowRight, Store } from 'lucide-react'

import Logotipo from '@/components/logotipo'

import BackgroundShapes from './background-shapes'
import {
  pageCardCss,
  pageCodeCss,
  pageDescriptionCss,
  pageIllustrationCss,
  pagePrimaryActionCss,
  pageSecondaryActionCss,
  pageTitleCss,
} from './define-styles'
import { usePagesValidateSession } from './use-pages-validate-session'

const EstablishmentNotFoundPage = () => {
  const { navigateToPreviousPage } = usePagesValidateSession()

  return (
    <Flex
      as="section"
      flexDir={{ base: 'column-reverse', md: 'row' }}
      align="center"
      justify="space-between"
      gap={{ base: '6', md: '10' }}
      css={pageCardCss}
    >
      <BackgroundShapes />

      <Stack gap="6" align="flex-start" minW="0" zIndex="1">
        <Logotipo variant="horizontal" h="8" />

        <Stack gap="2">
          <Text as="span" css={pageCodeCss}>
            404
          </Text>
          <Heading as="h1" css={pageTitleCss}>
            Estabelecimento não encontrado
          </Heading>
          <Text css={pageDescriptionCss}>
            O endereço pode ter mudado ou o estabelecimento pertence a outra
            organização. Abra a lista para encontrá-lo.
          </Text>
        </Stack>

        <Stack gap="3" align="flex-start">
          <Button asChild size="sm" css={pagePrimaryActionCss}>
            <Link to="/establishment">
              <Icon as={Store} />
              Ver estabelecimentos
            </Link>
          </Button>

          <Button
            variant="plain"
            size="sm"
            css={pageSecondaryActionCss}
            onClick={navigateToPreviousPage}
          >
            <Icon as={ArrowRight} />
            Voltar para a página anterior
          </Button>
        </Stack>
      </Stack>

      <Image
        src="/illustrations/status/not-found.svg"
        alt=""
        css={pageIllustrationCss}
      />
    </Flex>
  )
}

export default EstablishmentNotFoundPage
