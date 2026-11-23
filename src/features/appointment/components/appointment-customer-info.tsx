import {
  chakra,
  Flex,
  HStack,
  Icon,
  Separator,
  Stack,
  Text,
} from '@chakra-ui/react'
import { SmartphoneIcon, UserCircle2 } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'

import { linkWhatsAppClient } from '@/shared/helpers/link-whatsapp'

interface AppointmentCustomerInfoProps {
  name: string
  phoneNumber?: string
  orientation: 'horizontal' | 'vertical'
}

const ButtonWhatsapp = chakra('button', {
  className: 'button-whatsapp',
  base: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    gap: '2',
    w: 'fit',
    fontSize: 'sm',
    letterSpacing: 'wider',
    rounded: 'md',
    color: { _light: 'green.500', _dark: 'green.400' },
    transition: 'colors',
    _hover: {
      color: { _light: 'green.400', _dark: 'green.600' },
    },
  },
})

const AppointmentCustomerInfo = ({
  name,
  phoneNumber,
  orientation,
}: AppointmentCustomerInfoProps) => {
  const isHorizontal = orientation === 'horizontal'

  function customWhatsAppMessageCliente(phone: string) {
    return linkWhatsAppClient({
      cellphone: phone,
      message: `Olá ${name}, gostaria de mais informações sobre o agendamento.`,
    })
  }

  return (
    <Stack
      gap="1"
      direction={isHorizontal ? 'row' : 'column'}
      align={isHorizontal ? 'center' : 'start'}
    >
      <Flex
        align="center"
        gap="1"
        color={{ _light: 'tertiary.700', _dark: 'tertiary.500/80' }}
      >
        <Icon as={UserCircle2} boxSize="4" />
        <Text letterSpacing="wider" fontWeight="normal" fontSize="sm">
          {name}
        </Text>
      </Flex>

      {isHorizontal && (
        <Separator
          h="4"
          orientation="vertical"
          borderColor={{ _light: 'gray.200', _dark: 'secondary.400/20' }}
        />
      )}

      {phoneNumber ? (
        <ButtonWhatsapp
          onClick={() => customWhatsAppMessageCliente(phoneNumber)}
        >
          <Icon as={FaWhatsapp} boxSize="4" />
          {phoneNumber}
        </ButtonWhatsapp>
      ) : (
        <HStack
          gap="2"
          color={{ _light: 'tertiary.700', _dark: 'tertiary.500/80' }}
        >
          <Icon as={SmartphoneIcon} boxSize="4" />
          <Text fontWeight="medium">{phoneNumber}</Text>
        </HStack>
      )}
    </Stack>
  )
}

export default AppointmentCustomerInfo
