import { chakra, defineRecipe } from '@chakra-ui/react'

const baseSidebarBottomNavigationItemRecipe = defineRecipe({
  className: 'sidebar-bottom-navigation-item',
  base: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1',
    minW: '0',
    py: '2',
    fontSize: 'xs',
    lineHeight: 'short',
    cursor: 'pointer',
    color: 'sidebar.item.color',
    transition: 'colors',
    _focusVisible: {
      outline: '2px solid',
      outlineColor: 'colorPalette.focusRing',
      outlineOffset: '-2px',
      rounded: 'lg',
    },
  },
  variants: {
    active: {
      true: {
        fontWeight: 'semibold',
        color: { _light: 'navy.600', _dark: 'sea.400' },
      },
      false: {},
    },
  },
  defaultVariants: {
    active: false,
  },
})

const SidebarBottomNavigationItem = chakra(
  'button',
  baseSidebarBottomNavigationItemRecipe,
)

export default SidebarBottomNavigationItem
