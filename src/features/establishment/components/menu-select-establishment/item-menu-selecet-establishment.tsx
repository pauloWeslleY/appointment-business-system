import { Icon, Menu } from '@chakra-ui/react'
import { useParams } from '@tanstack/react-router'
import { CircleCheckBigIcon } from 'lucide-react'

import { menuItemCss } from '@/theme/styles/global-styles'

import type { EstablishmentListApiResponse } from '../../types/get-establishment-api.response.type'
import { MenuEstablishmentDetail } from './menu-establishment-detail'

interface ItemMenuSelectEstablishmentProps {
  establishment: EstablishmentListApiResponse[number]
}

const ItemMenuSelectEstablishment = ({
  establishment,
}: ItemMenuSelectEstablishmentProps) => {
  const activeEstablishmentSlug = useParams({
    from: '/_app/_authenticated/dashboard/$slug',
    select: (dashboardParams) => dashboardParams.slug,
  })

  const isActive = establishment.slug === activeEstablishmentSlug

  return (
    <Menu.Item
      value={establishment.slug}
      css={menuItemCss}
      minW="300px"
      bg={
        isActive
          ? {
              _light: 'blackAlpha.200',
              _dark: 'blackAlpha.400',
            }
          : 'initial'
      }
    >
      <MenuEstablishmentDetail establishment={establishment} spaceY="1.5" />

      {isActive && (
        <Icon
          as={CircleCheckBigIcon}
          boxSize="4"
          ml="auto"
          aria-hidden="true"
          color="green.500"
        />
      )}
    </Menu.Item>
  )
}

export default ItemMenuSelectEstablishment
