import {
  Box,
  Container,
  Flex,
  For,
  Grid,
  Heading,
  Text,
} from '@chakra-ui/react'
import {
  ChartNoAxesCombinedIcon,
  HeartIcon,
  LockKeyholeIcon,
  ZapIcon,
} from 'lucide-react'

import Eyebrow from './evebrow'

const SessionDetails = () => {
  return (
    <Box as="section" bg="linear-gradient(110deg, #eefbfa, #f1fcfc)" py="8">
      <Container maxW="breakpoint-2xl" px={{ base: 6, md: 10 }}>
        <Eyebrow>Por que escolher</Eyebrow>
        <Heading as="h2" fontSize="30px" lineHeight="1.15" mb="6">
          Para negócios que atendem com hora marcada
        </Heading>

        <Grid
          templateColumns={{ base: '1fr 1fr', md: 'repeat(4, 1fr)' }}
          gap="7"
        >
          <For
            each={[
              {
                icon: ZapIcon,
                title: 'Receba pedidos de agendamento online',
                text: 'Compartilhe seu link para que os clientes vejam os horários disponíveis.',
              },
              {
                icon: HeartIcon,
                title: 'Consulte o histórico do cliente',
                text: 'Veja os atendimentos anteriores antes da próxima visita.',
              },
              {
                icon: ChartNoAxesCombinedIcon,
                title: 'Acompanhe os resultados',
                text: 'Consulte os indicadores do negócio no painel.',
              },
              {
                icon: LockKeyholeIcon,
                title: 'Solicite sinal nas reservas',
                text: 'Mostre aos clientes os dados de pagamento cadastrados pelo seu estabelecimento.',
              },
            ]}
          >
            {({ icon: Icon, title, text }) => (
              <Box key={title}>
                <Flex
                  color="sea.800"
                  bg="sea.100"
                  rounded="xl"
                  w="44px"
                  h="44px"
                  align="center"
                  justify="center"
                  mb="3"
                >
                  <Icon size={25} />
                </Flex>
                <Heading as="h3" fontSize="15px" mb="2">
                  {title}
                </Heading>
                <Text color="brand.slate" fontSize="14px" maxW="205px">
                  {text}
                </Text>
              </Box>
            )}
          </For>
        </Grid>
      </Container>
    </Box>
  )
}

export default SessionDetails
