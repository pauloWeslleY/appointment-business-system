import { Box, Card, Flex, For, HStack, Skeleton, Table } from '@chakra-ui/react'

import {
  cardSectionCss,
  skeletonCss,
  tableColumnsCss,
  tableRowsCss,
} from '@/theme/styles/global-styles'

function EstablishmentsPageSkeleton() {
  return (
    <Box
      role="status"
      aria-label="Carregando estabelecimentos"
      aria-busy="true"
    >
      <Box aria-hidden="true" spaceY={{ base: '4', lg: '8' }}>
        <Flex
          justify="space-between"
          align={{ base: 'start', lg: 'center' }}
          direction={{ base: 'column', lg: 'row' }}
          gap="3"
        >
          <HStack gap="2">
            <Skeleton boxSize="8" css={skeletonCss} />
            <Skeleton h="7" w="52" maxW="full" css={skeletonCss} />
          </HStack>
          <Skeleton h="8" w="44" css={skeletonCss} />
        </Flex>

        <Box spaceY="4">
          <Card.Root variant="outline" css={cardSectionCss}>
            <Flex direction={{ base: 'column', md: 'row' }} gap="4">
              <For each={['total', 'open', 'closed']}>
                {(stat) => (
                  <Flex
                    key={stat}
                    direction={{ base: 'row', md: 'column' }}
                    justify="space-between"
                    align={{ base: 'center', md: 'start' }}
                    gap="2"
                  >
                    <Skeleton h="4" w="44" maxW="full" css={skeletonCss} />
                    <Skeleton h="6" w="8" css={skeletonCss} />
                  </Flex>
                )}
              </For>
            </Flex>
          </Card.Root>

          <Card.Root
            variant="outline"
            css={cardSectionCss}
            spaceY={{ base: '4', lg: '6' }}
          >
            <Box spaceY="2">
              <Flex gap="2" wrap="wrap">
                <Skeleton h="9" w="min(350px, 100%)" css={skeletonCss} />
                <Skeleton h="9" w="min(250px, 100%)" css={skeletonCss} />
              </Flex>
              <Flex
                direction={{ base: 'column', md: 'row' }}
                align={{ base: 'stretch', md: 'center' }}
                gap={{ base: '2', md: '4' }}
              >
                <Skeleton h="4" w="28" css={skeletonCss} />
                <HStack>
                  <For each={['all', 'open', 'closed']}>
                    {(option) => (
                      <Skeleton
                        key={option}
                        h="9"
                        w={{ base: 'full', md: '24' }}
                        css={skeletonCss}
                      />
                    )}
                  </For>
                </HStack>
              </Flex>
            </Box>

            <Table.ScrollArea maxW="full" rounded="lg">
              <Table.Root variant="outline" minW="56rem">
                <Table.Header>
                  <Table.Row {...tableRowsCss}>
                    <Table.ColumnHeader w="12" {...tableColumnsCss} />
                    <For each={['36', '20', '28', '16', '24', '8']}>
                      {(width) => (
                        <Table.ColumnHeader key={width} {...tableColumnsCss}>
                          <Skeleton h="3" w={width} css={skeletonCss} />
                        </Table.ColumnHeader>
                      )}
                    </For>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  <For each={[1, 2, 3, 4]}>
                    {(row) => (
                      <Table.Row key={row} {...tableRowsCss}>
                        <Table.Cell>
                          <Skeleton boxSize="6" css={skeletonCss} />
                        </Table.Cell>
                        <Table.Cell>
                          <HStack>
                            <Skeleton
                              boxSize="10"
                              flexShrink="0"
                              css={skeletonCss}
                            />
                            <Box spaceY="2">
                              <Skeleton h="4" w="32" css={skeletonCss} />
                              <Skeleton h="3" w="24" css={skeletonCss} />
                            </Box>
                          </HStack>
                        </Table.Cell>
                        <For each={['24', '20', '16', '12', '8']}>
                          {(width) => (
                            <Table.Cell key={width}>
                              <Skeleton h="4" w={width} css={skeletonCss} />
                            </Table.Cell>
                          )}
                        </For>
                      </Table.Row>
                    )}
                  </For>
                </Table.Body>
              </Table.Root>
            </Table.ScrollArea>

            <Flex gap="3" justify="space-between" wrap="wrap">
              <HStack>
                <Skeleton h="8" w="28" css={skeletonCss} />
                <Skeleton h="8" w="16" css={skeletonCss} />
              </HStack>
              <Skeleton h="4" w="48" alignSelf="center" css={skeletonCss} />
            </Flex>
          </Card.Root>
        </Box>
      </Box>
    </Box>
  )
}

export default EstablishmentsPageSkeleton
