import { Box, type BoxProps, For } from '@chakra-ui/react'

import { GEOMETRICS_LAYOUT } from '../constants/geometrics-layout'

const GeometricForm = (props: BoxProps) => {
  return (
    <Box
      position="absolute"
      inset="0"
      overflow="hidden"
      pointerEvents="none"
      aria-hidden="true"
      {...props}
    >
      <For each={GEOMETRICS_LAYOUT}>
        {({ name, ...shapeProps }) => (
          <Box key={name} position="absolute" {...shapeProps} />
        )}
      </For>
    </Box>
  )
}

export default GeometricForm
