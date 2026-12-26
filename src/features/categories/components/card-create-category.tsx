import { Card, Flex, Icon, Text } from '@chakra-ui/react'
import { Plus } from 'lucide-react'

interface CardCreateCategoryProps {
  onCreateCategory: () => void
}

const CardCreateCategory = ({ onCreateCategory }: CardCreateCategoryProps) => {
  return (
    <Card.Root
      asChild
      variant="outline"
      h="full"
      minH="72"
      p="5"
      gap="1"
      rounded="xl"
      cursor="pointer"
      alignItems="center"
      justifyContent="center"
      borderWidth="2px"
      borderStyle="dashed"
      borderColor={{ _light: 'slate.300', _dark: 'slate.700' }}
      bg="transparent"
      transition="background 0.2s, border-color 0.2s"
      _hover={{
        borderColor: { _light: 'sea.400', _dark: 'sea.600' },
        bg: { _light: 'sea.50', _dark: 'sea.950/40' },
      }}
      _focusVisible={{
        outlineWidth: '2px',
        outlineStyle: 'solid',
        outlineColor: { _light: 'sea.400', _dark: 'sea.600' },
      }}
    >
      <button type="button" onClick={onCreateCategory}>
        <Flex
          align="center"
          justify="center"
          boxSize="12"
          mb="2"
          rounded="full"
          bg={{ _light: 'gray.100', _dark: 'whiteAlpha.100' }}
        >
          <Icon
            as={Plus}
            boxSize="5"
            color={{ _light: 'sea.600', _dark: 'sea.400' }}
          />
        </Flex>
        <Text fontWeight="semibold">Criar categoria</Text>
        <Text
          fontSize="sm"
          textAlign="center"
          color={{ _light: 'gray.500', _dark: 'gray.400' }}
        >
          Ex.: Química, Tratamentos, Promoções
        </Text>
      </button>
    </Card.Root>
  )
}

export default CardCreateCategory
