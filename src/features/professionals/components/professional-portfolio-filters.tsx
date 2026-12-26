import { Badge, Button, Collapsible, Flex, Icon } from '@chakra-ui/react'
import { FilterX, SlidersHorizontal } from 'lucide-react'
import type { ReactNode } from 'react'

import { useProfessionalPortfolioFiltersPanel } from '../hooks/use-professional-portfolio-filters-panel'

interface ProfessionalPortfolioFiltersProps {
  leadingControls: ReactNode
  trailingControls?: ReactNode
  children: ReactNode
}

const ProfessionalPortfolioFilters = ({
  leadingControls,
  trailingControls,
  children,
}: ProfessionalPortfolioFiltersProps) => {
  const {
    activeProfessionalPortfolioFiltersCount,
    hasActiveProfessionalPortfolioFilters,
    clearProfessionalPortfolioFilters,
  } = useProfessionalPortfolioFiltersPanel()

  return (
    <Collapsible.Root>
      <Flex align="center" justify="space-between" gap="2" flexWrap="wrap">
        <Flex align="center" gap="2" flexWrap="wrap">
          {leadingControls}
        </Flex>

        <Flex align="center" gap="2" flexWrap="wrap">
          {trailingControls}

          <Collapsible.Trigger asChild>
            <Button size="sm" variant="outline" rounded="lg">
              <Icon as={SlidersHorizontal} boxSize="4" />
              Filtros
              {hasActiveProfessionalPortfolioFilters && (
                <Badge rounded="full" colorPalette="brand" variant="solid">
                  {activeProfessionalPortfolioFiltersCount}
                </Badge>
              )}
            </Button>
          </Collapsible.Trigger>
        </Flex>
      </Flex>

      <Collapsible.Content>
        <Flex
          mt="3"
          p="3"
          gap="2"
          align="center"
          flexWrap="wrap"
          rounded="lg"
          borderWidth="1px"
          borderColor={{ _light: 'slate.200', _dark: 'slate.800' }}
          bg={{ _light: 'slate.50', _dark: 'slate.950' }}
        >
          {children}

          <Button
            size="sm"
            variant="ghost"
            rounded="lg"
            colorPalette="red"
            disabled={!hasActiveProfessionalPortfolioFilters}
            onClick={clearProfessionalPortfolioFilters}
          >
            <Icon as={FilterX} boxSize="4" />
            Limpar filtros
          </Button>
        </Flex>
      </Collapsible.Content>
    </Collapsible.Root>
  )
}

export default ProfessionalPortfolioFilters
