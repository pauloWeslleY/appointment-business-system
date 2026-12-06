import { Card, type CardRootProps } from '@chakra-ui/react'

import { colorDefaultTheme } from '@/shared/constants/color-default-theme'
import { cardSectionCss } from '@/theme/styles/global-styles'

export function SubscriptionSection(props: CardRootProps) {
  return (
    <Card.Root
      variant="outline"
      p={{ base: '4', md: '6' }}
      css={cardSectionCss}
      colorPalette={colorDefaultTheme}
      {...props}
    />
  )
}
