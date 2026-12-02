import { Alert, Avatar, HStack, Skeleton, Stack, Text } from '@chakra-ui/react'

import { useProfessionalPortfolioProfile } from '../hooks/use-professional-portfolio-profile'

const ProfessionalPortfolioProfile = () => {
  const {
    professionalDisplayName,
    professionalImageUrl,
    professionalProfileSubtitle,
    hasProfessionalProfileSubtitle,
    isLoadingProfessionalDetails,
    professionalDetailsError,
  } = useProfessionalPortfolioProfile()

  if (professionalDetailsError) {
    return (
      <Alert.Root status="warning" rounded="lg">
        <Alert.Indicator />
        <Alert.Title>{professionalDetailsError.message}</Alert.Title>
      </Alert.Root>
    )
  }

  if (isLoadingProfessionalDetails) {
    return (
      <HStack gap="4" role="status" aria-label="Carregando profissional">
        <Skeleton boxSize="14" rounded="full" />
        <Stack gap="2">
          <Skeleton h="5" w="48" rounded="lg" />
          <Skeleton h="4" w="64" rounded="lg" />
        </Stack>
      </HStack>
    )
  }

  return (
    <HStack gap="4">
      <Avatar.Root size="xl" colorPalette="brand">
        <Avatar.Fallback name={professionalDisplayName} />
        {professionalImageUrl && <Avatar.Image src={professionalImageUrl} />}
      </Avatar.Root>

      <Stack gap="0.5">
        <Text textStyle="xl" fontWeight="semibold">
          {professionalDisplayName}
        </Text>

        {hasProfessionalProfileSubtitle && (
          <Text textStyle="sm" color="app.fgMuted">
            {professionalProfileSubtitle}
          </Text>
        )}
      </Stack>
    </HStack>
  )
}

export default ProfessionalPortfolioProfile
