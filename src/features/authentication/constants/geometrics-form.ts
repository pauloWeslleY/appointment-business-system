import type { BoxProps } from '@chakra-ui/react'

interface GeometricShape extends BoxProps {
  name: string
}

export const SHAPES: GeometricShape[] = [
  {
    name: 'top-circle',
    display: {
      base: 'none',
      '2xl': 'block',
    },
    top: '-240px',
    left: '46%',
    w: '420px',
    h: '420px',
    borderRadius: 'full',
    bg: 'brand.mint',
  },
  {
    name: 'right-ellipse',
    top: '15%',
    right: '-180px',
    w: '550px',
    h: '380px',
    borderRadius: 'full',
    bg: 'brand.navy/40',
    transform: 'rotate(-35deg)',
  },
  {
    name: 'bottom-left-circle',
    bottom: '-180px',
    left: '-140px',
    w: '400px',
    h: '400px',
    borderRadius: 'full',
    bg: 'brand.sea',
    opacity: 0.65,
  },
  {
    name: 'bottom-ellipse',
    bottom: '-140px',
    right: '10%',
    w: '480px',
    h: '260px',
    borderRadius: 'full',
    bg: 'brand.navy/70',
    transform: 'rotate(30deg)',
  },

  // Anéis vazados
  {
    name: 'top-left-ring',
    top: '8%',
    left: '-60px',
    w: '220px',
    h: '220px',
    borderRadius: 'full',
    borderWidth: '28px',
    borderColor: 'brand.sea',
    opacity: 0.5,
  },
  {
    name: 'center-right-ring',
    top: '88%',
    right: '52%',
    w: '120px',
    h: '120px',
    borderRadius: 'full',
    borderWidth: '14px',
    borderColor: 'brand.mint',
    display: {
      base: 'none',
      md: 'block',
    },
  },

  // Triângulo
  {
    name: 'top-right-triangle',
    top: '6%',
    right: '18%',
    w: '110px',
    h: '100px',
    bg: 'brand.sea',
    clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
    transform: 'rotate(18deg)',
    opacity: 0.85,
  },

  // Losango
  {
    name: 'bottom-center-diamond',
    display: {
      base: 'none',
      '2xl': 'block',
    },
    bottom: '48%',
    left: '54%',
    w: '70px',
    h: '70px',
    bg: 'brand.mint',
    transform: 'rotate(45deg)',
    borderRadius: '12px',
    opacity: 0.9,
  },
]
