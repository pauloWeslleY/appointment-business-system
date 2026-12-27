import { Card, defineStyle, Separator, Stat } from '@chakra-ui/react'

import { cardSectionCss } from '@/theme/styles/global-styles'

import { useStatsEstablishments } from './hooks/use-stats-establishments'

const cssSeparatorStatsEstablishments = defineStyle({
  height: {
    base: 'auto',
    md: '14',
  },
  width: {
    base: 'full',
    md: 'auto',
  },
  borderColor: {
    _light: 'gray.200',
    _dark: 'secondary.500/20',
  },
})

const cssStatsEstablishments = defineStyle({
  w: {
    base: 'full',
    md: 'auto',
  },
  justifyContent: {
    base: 'space-between',
    lg: 'flex-start',
  },
  flexDir: {
    base: 'row',
    md: 'column',
  },
})

const StatsEstablishments = () => {
  const { establishmentStats, separatorOrientation } = useStatsEstablishments()

  return (
    <Card.Root
      variant="outline"
      css={cardSectionCss}
      display="flex"
      alignItems="center"
      gap={{
        base: '2',
        md: '4',
      }}
      flexDir={{
        base: 'column',
        md: 'row',
      }}
    >
      <Stat.Root css={cssStatsEstablishments}>
        <Stat.Label>Total de Estabelecimentos</Stat.Label>
        <Stat.ValueText>{establishmentStats.total}</Stat.ValueText>
      </Stat.Root>

      <Separator
        orientation={separatorOrientation}
        css={cssSeparatorStatsEstablishments}
      />

      <Stat.Root css={cssStatsEstablishments}>
        <Stat.Label>Total de Estabelecimentos Abertos</Stat.Label>
        <Stat.ValueText>{establishmentStats.totalOpening}</Stat.ValueText>
      </Stat.Root>

      <Separator
        orientation={separatorOrientation}
        css={cssSeparatorStatsEstablishments}
      />

      <Stat.Root css={cssStatsEstablishments}>
        <Stat.Label>Total de Estabelecimentos Fechados</Stat.Label>
        <Stat.ValueText>{establishmentStats.totalClosed}</Stat.ValueText>
      </Stat.Root>
    </Card.Root>
  )
}

export default StatsEstablishments
