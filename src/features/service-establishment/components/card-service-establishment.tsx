import {
  AspectRatio,
  Card,
  Flex,
  HStack,
  Icon,
  Image,
  Text,
} from '@chakra-ui/react'
import { ClockIcon, FileImageIcon } from 'lucide-react'

import { Tooltip } from '@/components/ui/tooltip'
import { formatCurrencyInCents } from '@/shared/utils/formatted-price'
import { cardCss } from '@/theme/styles/global-styles'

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
  const serviceInPrice = formatCurrencyInCents(service.servicePriceInCents)
  const formattedDuration = formattedDurationInMinutesService(
    service.durationInMinutes ?? 0,
  )

  return (
    <Card.Root variant="outline" css={cardCss}>
      <AspectRatio
        w="full"
        flexShrink="0"
        rounded="lg"
        overflow="hidden"
        ratio={16 / 9}
      >
        {service.imageUrl ? (
          <Image src={service.imageUrl} alt={service.name} objectFit="cover" />
        ) : (
          <Flex
            justify="center"
            align="center"
            bg={{
              _light: 'gray.200',
              _dark: 'slate.800/30',
            }}
          >
            <Icon as={FileImageIcon} boxSize="12" aria-label="Sem imagem" />
          </Flex>
        )}
      </AspectRatio>

      <Card.Header p="0" mt="2" gap="1">
        <HStack justify="space-between" gap="2">
          <HStack gap="1.5" minW="0" flexWrap="wrap">
            <ServiceCategoryBadge serviceCategory={service.category} />
            <StatusServiceEstablishment status={service.status} color="color" />
          </HStack>
          <Flex flexShrink="0">
            <MenuActionServicesTable service={service} />
          </Flex>
        </HStack>

        <Tooltip content={service.name} showArrow>
          <Card.Title fontSize={{ base: 'md', md: 'lg' }} lineClamp={2}>
            {service.name}
          </Card.Title>
        </Tooltip>
      </Card.Header>

      <Card.Body px="0" py="2">
        <Tooltip content={service.description} showArrow>
          <Card.Description fontSize="sm" lineClamp={2}>
            {service.description}
          </Card.Description>
        </Tooltip>
      </Card.Body>

      <Card.Footer p="0" justifyContent="space-between" gap="2" flexWrap="wrap">
        <Text fontSize="sm" fontWeight="semibold">
          {serviceInPrice}
        </Text>
        <HStack gap="1" fontSize="sm" color="fg.muted">
          <Icon as={ClockIcon} boxSize="4" />
          <Text>{formattedDuration}</Text>
        </HStack>
      </Card.Footer>
    </Card.Root>
  )
}

export default CardServiceEstablishment
