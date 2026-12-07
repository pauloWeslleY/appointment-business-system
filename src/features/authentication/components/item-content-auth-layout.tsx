import { Box, Flex, Icon, type IconProps, Text } from '@chakra-ui/react'
import { BuildingComplex, CalendarCheck, Users } from 'lucide-react'
import { type ElementType } from 'react'

interface ItemContentAuthLayoutProps {
  index: number
  item: {
    title: string
    description: string
  }
}

interface ItemContentIconProps {
  icon: ElementType
  bg: IconProps['bg']
  color: IconProps['color']
}

const iconsSummary: Record<string, ItemContentIconProps> = {
  '0': {
    icon: CalendarCheck,
    bg: { _light: 'green.200', _dark: 'green.900/20' },
    color: { _light: 'green.700', _dark: 'green.300' },
  },
  '1': {
    icon: Users,
    bg: { _light: 'blue.200', _dark: 'blue.900/20' },
    color: { _light: 'blue.700', _dark: 'blue.300' },
  },
  '2': {
    icon: BuildingComplex,
    bg: { _light: 'purple.200', _dark: 'purple.900/20' },
    color: { _light: 'purple.700', _dark: 'purple.300' },
  },
} as const

const ItemContentAuthLayout = ({ index, item }: ItemContentAuthLayoutProps) => {
  const { bg, color, icon: IconComponent } = iconsSummary[String(index)]

  return (
    <Flex
      w="full"
      align="center"
      gap="4"
      py="2"
      px="6"
      rounded="2xl"
      shadow="shape"
      borderWidth="1px"
      borderColor={{
        _light: 'slate.500/20',
        _dark: 'slate.200/10',
      }}
      bg={{
        _light: 'whiteAlpha.600',
        _dark: 'slate.800/80',
      }}
    >
      <Flex
        align="center"
        justify="center"
        rounded="full"
        bg={bg}
        boxSize="10"
        fontSize="sm"
        fontWeight="light"
        p="2"
      >
        <Icon as={IconComponent} color={color} />
      </Flex>

      <Box spaceY="1">
        <Text
          fontWeight="semibold"
          fontSize="lg"
          lineHeight="short"
          color={{ _light: 'slate.950', _dark: 'sea.200' }}
        >
          {item.title}
        </Text>
        <Text
          fontWeight="normal"
          fontSize="sm"
          lineHeight="short"
          letterSpacing="wider"
          color={{ _light: 'blackAlpha.700', _dark: 'slate.300' }}
        >
          {item.description}
        </Text>
      </Box>
    </Flex>
  )
}

export default ItemContentAuthLayout
