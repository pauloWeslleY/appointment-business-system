import type { ColorPalette } from '@chakra-ui/react'
import { BuildingComplexIcon, CalendarCheckIcon, UsersIcon } from 'lucide-react'
import type { ElementType } from 'react'

interface ItemContentIconProps {
  icon: ElementType
  colorSchema: ColorPalette
}

export const itensTimeline = (index: number) => {
  const iconsSummary: Record<number, ItemContentIconProps> = {
    0: { icon: CalendarCheckIcon, colorSchema: 'green' },
    1: { icon: UsersIcon, colorSchema: 'blue' },
    2: { icon: BuildingComplexIcon, colorSchema: 'purple' },
  } as const

  return iconsSummary[index]
}
