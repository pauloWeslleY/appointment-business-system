import {
  AspectRatio,
  Box,
  Card,
  Flex,
  HStack,
  Icon,
  Image,
  Separator,
  Text,
  VStack,
} from '@chakra-ui/react'
import { ClockIcon, FileImageIcon } from 'lucide-react'

import { Tooltip } from '@/components/ui/tooltip'
import { formatCurrencyInCents } from '@/shared/utils/formatted-price'
import { cardCss } from '@/theme/styles/global-styles'

import { mapColorStatusServiceEstablishment } from '../helpers/status-service-establishement'
import { type ServicePageItemModel } from '../types/service-page-api.type'
import { formattedDurationInMinutesService } from '../utils/formatted-duration-in-minutes-service'
import MenuActionServicesTable from './menu-action-services-table'
import ServiceCategoryBadge from './service-category-badge'
import StatusServiceEstablishment from './status-service-establishment'

interface CardServiceEstablishmentProps {
  service: ServicePageItemModel
}

const CardServiceEstablishment = ({
  service,
}: CardServiceEstablishmentProps) => {
  const mapStatus = mapColorStatusServiceEstablishment(service.status, 'color')
  const formattedDuration = formattedDurationInMinutesService(
    service.durationInMinutes ?? 0,
  )

  return (
    <Card.Root variant="outline" css={cardCss}>
      <Box flexShrink="0">
        {service.imageUrl && (
          <AspectRatio
            maxW="400px"
            ratio={{
              base: 1,
              md: 4 / 3,
            }}
          >
            <Image
              src={service.imageUrl}
              alt={service.name}
              // h="20"
              // w="full"
              rounded="lg"
              objectFit="cover"
            />
          </AspectRatio>
        )}

        {!service.imageUrl && (
          <Flex
            justify="center"
            align="center"
            bg={{ _light: 'gray.200', _dark: 'slate.800/30' }}
            rounded="xl"
            p="2"
            h="20"
            w="28"
          >
            <Icon as={FileImageIcon} boxSize="12" />
          </Flex>
        )}
      </Box>

      <Card.Header
        p="0"
        display="flex"
        flexDir="row"
        justifyContent="space-between"
        alignItems="center"
        pb="1.5"
        borderBottomWidth="4px"
        borderColor={{
          _light: `${mapStatus.color}.500`,
          _dark: `${mapStatus.color}.300`,
        }}
      >
        <HStack gap="2" align="center" minW="0" flexWrap="wrap">
          <Tooltip content={service.name} showArrow>
            <Text
              overflowWrap="anywhere"
              truncate
              maxW={{
                base: '3xs',
              }}
            >
              {service.name}
            </Text>
          </Tooltip>

          <Separator
            orientation="vertical"
            height="6"
            borderColor={{
              _light: 'gray.200',
              _dark: 'secondary.500/20',
            }}
          />

          <StatusServiceEstablishment status={service.status} color="color" />
        </HStack>

        <div>
          <MenuActionServicesTable service={service} />
        </div>
      </Card.Header>

      <Card.Body
        p="0"
        display="flex"
        flexDir="row"
        alignItems="center"
        gap="4"
        py="2"
      >
        <Box flexShrink="0">
          {service.imageUrl && (
            <Image
              src={service.imageUrl}
              alt={service.name}
              h="20"
              w="28"
              rounded="lg"
            />
          )}

          {!service.imageUrl && (
            <Flex
              justify="center"
              align="center"
              bg={{ _light: 'gray.200', _dark: 'slate.800/30' }}
              rounded="xl"
              p="2"
              h="20"
              w="28"
            >
              <Icon as={FileImageIcon} boxSize="12" />
            </Flex>
          )}
        </Box>

        <VStack align="start" gap="1" minW="0" overflowWrap="anywhere">
          <ServiceCategoryBadge serviceCategory={service.category} />
          <Tooltip content={service.description} showArrow>
            <Text fontSize="sm" fontWeight="normal" maxW="full" truncate>
              {service.description}
            </Text>
          </Tooltip>
          <Flex
            align="center"
            gap="1"
            color={{ _light: 'gray.700', _dark: 'gray.400' }}
          >
            <Icon as={ClockIcon} boxSize="4" />
            <Text lineHeight="1.8" fontSize="sm" letterSpacing="wide">
              {formattedDuration}
            </Text>
          </Flex>

          <Text
            fontSize="sm"
            letterSpacing="wide"
            color={{ _light: 'gray.700', _dark: 'gray.400' }}
          >
            {formatCurrencyInCents(service.servicePriceInCents)}
          </Text>
        </VStack>
      </Card.Body>
    </Card.Root>
  )
}

export default CardServiceEstablishment
