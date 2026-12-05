import { Box, Flex, HStack, Separator } from '@chakra-ui/react'
import { type PropsWithChildren, type ReactElement } from 'react'

import type { EstablishmentSlugApiResponse } from '@/features/establishment/types/get-establishment-api.response.type'

import MenuNotifications from '../menu-notifications'
import MenuProfile from '../menu-profile'
import MenuSettings from '../menu-settings'
import MenuTheme from '../menu-theme'

interface SidebarHeaderProps {
  establishment?: EstablishmentSlugApiResponse
  select?: ReactElement
}

const SidebarHeader = ({
  children,
  select,
  establishment,
}: PropsWithChildren<SidebarHeaderProps>) => {
  return (
    <Flex
      as="header"
      align="center"
      justify="space-between"
      px={{ base: '2', lg: '4' }}
      w="full"
      minH="20"
      py="3"
      gap="2"
      flexWrap="wrap"
    >
      <HStack minW="0" flex="1" pl={{ base: '0', lg: '4' }}>
        {children}
      </HStack>

      <Flex align="center" flexShrink="0" gap={{ base: '1', md: '4' }}>
        {select && (
          <Flex
            align="center"
            gap={{ base: '1', md: '4' }}
            display={{ base: 'none', lg: 'flex' }}
          >
            {select}

            <Separator
              h="8"
              orientation="vertical"
              borderColor={{ _light: 'gray.200', _dark: 'gray.500' }}
            />
          </Flex>
        )}

        <MenuTheme />
        <MenuSettings />
        <Box display={{ base: 'none', lg: 'block' }}>
          <MenuNotifications establishment={establishment} />
        </Box>
        <MenuProfile />
      </Flex>
    </Flex>
  )
}

export default SidebarHeader
