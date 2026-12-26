import {
  Box,
  Container,
  defineStyle,
  Flex,
  Grid,
  GridItem,
  VStack,
} from '@chakra-ui/react'

import { ColorModeButton } from '@/components/ui/color-mode'

import BannerAuth from '../components/banner-auth'
import FooterAuthLayout from '../components/footer-auth-layout'
import GeometricBackground from '../components/geometric-background'
import GeometricForm from '../components/geometric-form'

const sectionAuthLayoutCss = defineStyle({
  shadow: 'xs',
  rounded: '4xl',
  border: '1px solid',
  borderColor: {
    _light: 'slate.200',
    _dark: 'slate.400/30',
  },
})

const AuthLayoutContainer = ({ children }: { children: React.ReactNode }) => {
  return (
    <VStack
      align="center"
      isolation="isolate"
      minH="dvh"
      p={{
        base: '4',
        md: '8',
      }}
      bgGradient="to-bl"
      gradientFrom={{
        _light: 'navy.300',
        _dark: 'primary.400',
      }}
      gradientTo={{
        _light: 'app.accent',
        _dark: 'slate.950',
      }}
      pos="relative"
    >
      <Box
        pos="absolute"
        top="2"
        right="2"
        display={{
          base: 'none',
          xl: 'block',
        }}
      >
        <ColorModeButton size="2xs" rounded="full" variant="ghost" />
      </Box>

      <GeometricBackground
        zIndex="-1"
        display={{
          base: 'none',
          xl: 'block',
        }}
      />

      <GeometricForm
        zIndex="-1"
        display={{
          base: 'block',
          xl: 'none',
        }}
      />

      <Grid
        zIndex="2"
        templateColumns={{
          base: '1fr',
          lg: 'repeat(2, 1fr)',
        }}
        gap="2"
        w="full"
        h="full"
        flex="1"
      >
        <BannerAuth css={sectionAuthLayoutCss} />

        <GridItem
          minW="0"
          colSpan={{
            base: 1,
            lg: 2,
            xl: 1,
          }}
          display="flex"
          flexDir="column"
          justifyContent="center"
        >
          <Flex
            flexDir="column"
            justify="center"
            align="center"
            pos="relative"
            px={{
              base: '4',
              lg: '6',
              '2xl': '40',
            }}
            flex="1"
          >
            <Box
              pos="absolute"
              top="2"
              right="2"
              display={{
                base: 'block',
                xl: 'none',
              }}
            >
              <ColorModeButton rounded="full" variant="ghost" />
            </Box>

            <Container maxW="breakpoint-md">{children}</Container>
          </Flex>

          <FooterAuthLayout />
        </GridItem>
      </Grid>
    </VStack>
  )
}

export default AuthLayoutContainer
