import { createListCollection } from '@chakra-ui/react'

export const mapGenderLabel: Record<string, string> = {
  male: 'Masculino',
  female: 'Feminino',
  other: 'Outro',
} as const

export const customerSexCollection = createListCollection({
  items: Object.entries(mapGenderLabel).map(
    ([customerSexValue, customerSexLabel]) => ({
      label: customerSexLabel,
      value: customerSexValue,
    }),
  ),
})
