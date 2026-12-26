import { Card, Flex, Icon } from '@chakra-ui/react'
import { type ElementType, type PropsWithChildren } from 'react'

import { colorDefaultTheme } from '@/shared/constants/color-default-theme'

interface CardHeaderDashboardProps {
  title: string
  icon: ElementType
}

const CardHeaderDashboard = ({
  icon,
  children,
  title,
}: PropsWithChildren<CardHeaderDashboardProps>) => {
  return (
    <Card.Header
      display="flex"
      flexDirection="row"
      alignItems="center"
      justifyContent="space-between"
      gap="2"
    >
      <Flex align="center" gap="3">
        <Flex
          bg={{
            _light: `${colorDefaultTheme}.600/20`,
            _dark: `${colorDefaultTheme}.400/20`,
          }}
          boxSize="8"
          align="center"
          justify="center"
          rounded="full"
        >
          <Icon
            as={icon}
            boxSize="4"
            color={{
              _light: `${colorDefaultTheme}.600`,
              _dark: `${colorDefaultTheme}.400`,
            }}
          />
        </Flex>
        <Card.Title fontSize="md">{title}</Card.Title>
      </Flex>

      {children}
    </Card.Header>
  )
}

export default CardHeaderDashboard
