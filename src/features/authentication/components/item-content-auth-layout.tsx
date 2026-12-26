import { Icon, Timeline } from '@chakra-ui/react'

import { itensTimeline } from '../helpers/itens-timeline'

interface ItemContentAuthLayoutProps {
  index: number
  item: {
    title: string
    description: string
  }
}

const ItemContentAuthLayout = ({ index, item }: ItemContentAuthLayoutProps) => {
  const { icon, colorSchema } = itensTimeline(index)

  return (
    <Timeline.Item colorPalette={colorSchema}>
      <Timeline.Connector>
        <Timeline.Separator
          borderColor={{
            _light: 'slate.300',
            _dark: 'slate.800',
          }}
        />
        <Timeline.Indicator
          outlineColor={{
            _light: 'colorPalette.400/60',
            _dark: 'colorPalette.600/30',
          }}
          bg={{
            _light: 'colorPalette.200',
            _dark: 'colorPalette.900',
          }}
        >
          <Icon
            as={icon}
            color={{
              _light: 'colorPalette.700',
              _dark: 'colorPalette.400',
            }}
            boxSize="5"
          />
        </Timeline.Indicator>
      </Timeline.Connector>
      <Timeline.Content>
        <Timeline.Title>{item.title}</Timeline.Title>
        <Timeline.Description>{item.description}</Timeline.Description>
      </Timeline.Content>
    </Timeline.Item>
  )
}

export default ItemContentAuthLayout
