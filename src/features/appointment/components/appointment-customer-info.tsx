import {
  Avatar,
  chakra,
  Flex,
  HStack,
  Icon,
  Separator,
  Stack,
  Text,
} from '@chakra-ui/react'
import { SmartphoneIcon } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'

import { Tooltip } from '@/components/ui/tooltip'
import { linkWhatsAppClient } from '@/shared/helpers/link-whatsapp'

interface AppointmentCustomerInfoProps {
  name: string
  phoneNumber?: string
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
    fontSize: 'xs',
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
}: AppointmentCustomerInfoProps) => {
  function customWhatsAppMessageCliente(phone: string) {
    return linkWhatsAppClient({
      cellphone: phone,
      message: `Olá ${name}, gostaria de mais informações sobre o agendamento.`,
    })
  }

  return (
    <Stack gap="2" direction="row" align="center" minW="0" flexWrap="wrap">
      <Flex
        align="center"
        gap="2"
        minW="0"
        color={{ _light: 'tertiary.700', _dark: 'tertiary.500/80' }}
      >
        <Avatar.Root
          size="2xs"
          shape="rounded"
          flexShrink="0"
          outlineOffset="2px"
          outline="2px solid"
          outlineColor="slate.500/30"
        >
          <Avatar.Fallback name={name} />
        </Avatar.Root>
        <Text
          letterSpacing="wider"
          fontWeight="normal"
          fontSize="sm"
          overflowWrap="anywhere"
        >
          {name}
        </Text>
      </Flex>

      <Separator
        h="4"
        hideBelow="xl"
        orientation="vertical"
        borderColor={{ _light: 'gray.200', _dark: 'secondary.400/20' }}
      />

      {phoneNumber ? (
        <Tooltip content="Enviar mensagem pelo WhatsApp" showArrow>
          <ButtonWhatsapp
            onClick={() => customWhatsAppMessageCliente(phoneNumber)}
          >
            <Icon as={FaWhatsapp} boxSize="4" />
            {phoneNumber}
          </ButtonWhatsapp>
        </Tooltip>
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
