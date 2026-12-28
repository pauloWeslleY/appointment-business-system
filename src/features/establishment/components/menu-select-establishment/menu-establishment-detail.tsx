import {
  Badge,
  Box,
  type BoxProps,
  Flex,
  HStack,
  Separator,
  Text,
} from '@chakra-ui/react'

import { Status } from '@/components/ui/status'

import type { EstablishmentListApiResponse } from '../../types/get-establishment-api.response.type'
import { mapperEstablishmentData } from './helpers/menu-establishment-data'

interface MenuEstablishmentDetailProps extends BoxProps {
  establishment: EstablishmentListApiResponse[number]
}

export function MenuEstablishmentDetail({
  establishment,
  ...boxProps
}: MenuEstablishmentDetailProps) {
  const {
    nameEstablishment,
    colorOpenEstablishment,
    labelOpenEstablishment,
    statusEstablishmentMap,
    colorPaletteOpenEstablishment,
    openingHoursEstablishmentInfo,
  } = mapperEstablishmentData(establishment)

  return (
    <Box spaceY="1" textAlign="left" {...boxProps}>
      <Flex align="center" gap="2">
        <Text
          as="h2"
          lineHeight="1"
          fontSize={{
            base: 'xs',
          }}
        >
          {nameEstablishment}
        </Text>

        <Box
          boxSize="1"
          rounded="full"
          bg={{
            _light: 'gray.400',
            _dark: 'gray.600',
          }}
        />

        <Badge
          size="xs"
          variant="surface"
          colorPalette={statusEstablishmentMap.color}
        >
          {statusEstablishmentMap.label}
        </Badge>
      </Flex>

      <HStack
        align="center"
        flexWrap="wrap"
        colorPalette={colorPaletteOpenEstablishment}
      >
        <Text
          lineHeight="1"
          fontSize={{
            base: '2xs',
            md: 'xs',
          }}
          letterSpacing="wider"
          fontWeight="light"
          color={{
            _light: 'colorPalette.800',
            _dark: 'colorPalette.200',
          }}
        >
          {openingHoursEstablishmentInfo}
        </Text>

        <Separator
          orientation="horizontal"
          w="2"
          borderColor={{
            _light: 'gray.400',
            _dark: 'gray.600',
          }}
        />

        <Status size="sm" value={colorOpenEstablishment}>
          {labelOpenEstablishment}
        </Status>
      </HStack>
    </Box>
  )
}
