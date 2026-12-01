import { Button, Card, For, Icon, SimpleGrid, Text } from '@chakra-ui/react'
import { Link } from '@tanstack/react-router'
import { UserRoundIcon, UsersRoundIcon } from 'lucide-react'

import {
  EstablishmentStaffingMode,
  establishmentStaffingModeDescription,
  establishmentStaffingModeLabel,
} from '@/features/establishment/types/establishment-staffing-mode.type'

const onboardingStaffingModeOptions = [
  {
    staffingMode: EstablishmentStaffingMode.SOLO,
    icon: UserRoundIcon,
  },
  {
    staffingMode: EstablishmentStaffingMode.TEAM,
    icon: UsersRoundIcon,
  },
]

const OnboardingStaffingModeOptions = () => {
  return (
    <SimpleGrid columns={{ base: 1, md: 2 }} gap="3">
      <For each={onboardingStaffingModeOptions}>
        {(option) => (
          <Card.Root key={option.staffingMode} variant="outline" rounded="xl">
            <Card.Body gap="2">
              <Icon
                as={option.icon}
                boxSize="6"
                color={{ _light: 'sea.700', _dark: 'sea.300' }}
              />
              <Card.Title textStyle="md">
                {establishmentStaffingModeLabel[option.staffingMode]}
              </Card.Title>
              <Text textStyle="sm" color="fg.muted">
                {establishmentStaffingModeDescription[option.staffingMode]}
              </Text>
            </Card.Body>
            <Card.Footer>
              <Button asChild size="sm" rounded="lg" colorPalette="brand">
                <Link
                  to="/establishment/new"
                  search={{ staffing_mode: option.staffingMode }}
                >
                  Cadastrar estabelecimento
                </Link>
              </Button>
            </Card.Footer>
          </Card.Root>
        )}
      </For>
    </SimpleGrid>
  )
}

export default OnboardingStaffingModeOptions
