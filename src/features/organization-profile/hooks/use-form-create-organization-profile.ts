import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import {
  type LinkProps,
  useLocation,
  useNavigate,
} from '@tanstack/react-router'
import { type DefaultValues, useForm, useWatch } from 'react-hook-form'

import { toaster } from '@/components/ui/toaster'
import { useAppSession } from '@/features/authentication/hooks/use-app-session'
import { onboardingMutationOptions } from '@/features/onboarding/queries/onboarding.mutation-options'
import { createSlug } from '@/shared/utils/create-slug'
import {
  generateIdempotencyKey,
  idempotencyKeyStorage,
} from '@/shared/utils/idempotency-key'

import { organizationProfileMutationOptions } from '../queries/organization-profile-mutation-options'
import { CreateOrganizationProfileFormSchema } from '../schemas/create-organization-profile.schema'
import type { CreateOrganizationProfileFormData } from '../types/create-organization-profile.api'

const formDefaultValues =
  (): DefaultValues<CreateOrganizationProfileFormData> => ({
    name: '',
    profile: {
      legalName: '',
      tradeName: '',
      email: '',
      phone: '',
    },
  })

export function useFormCreateOrganizationProfile() {
  const { mutate: activateOnboardingOrganization } = useMutation(
    onboardingMutationOptions.activateOrganization(),
  )
  const { refetch: refetchAppSession } = useAppSession()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const {
    mutate: createOrganizationProfile,
    isPending: isPendingCreateOrganizationProfile,
  } = useMutation({
    ...organizationProfileMutationOptions.create(),
    onSuccess: (organizationProfileData) => {
      const hasCreatedProfile = organizationProfileData.created
        ? {
            type: 'success',
            title: 'Perfil empresarial criado com sucesso',
            description: `Perfil foi criado corretamente, para a organização ${organizationProfileData.organization.name}`,
          }
        : {
            type: 'warning',
            title: 'Ops! Aviso',
            description: `O Perfil para a organização ${organizationProfileData.organization.name} já cadastrado.`,
          }

      toaster.create({ ...hasCreatedProfile })
    },
    onError: (error) => {
      toaster.error({
        title: error.message || 'Erro ao criar perfil empresarial',
      })
    },
  })

  const {
    control,
    reset,
    register,
    setValue,
    setError,
    clearErrors,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateOrganizationProfileFormData>({
    resolver: zodResolver(CreateOrganizationProfileFormSchema),
    defaultValues: formDefaultValues(),
  })

  const pathCreateOrganization: LinkProps['to'] = '/organization/new'
  const fieldTradeName = useWatch({ control, name: 'profile.tradeName' })

  const syncNameFromTradeName = () => {
    if (!fieldTradeName || fieldTradeName.trim() === '') {
      setError('profile.tradeName', {
        type: 'manual',
        message: 'O nome fantasia precisa ser preenchido',
      })

      return
    }

    setValue('name', fieldTradeName)
    clearErrors('profile.tradeName')
  }

  const handleCreateOrganizationProfile = (
    data: CreateOrganizationProfileFormData,
  ) => {
    const key = idempotencyKeyStorage.getKey() || generateIdempotencyKey()
    const slug = createSlug(data.name)

    if (!slug.success) {
      toaster.error({
        title: 'Ops! Não foi possível gerar o slug.',
        description: slug.error,
      })

      setError('root', { type: 'manual', message: slug.error })
      return
    }

    idempotencyKeyStorage.setKey(key)
    createOrganizationProfile(
      {
        ...data,
        slug: slug.data,
        idempotencyKey: key,
      },
      {
        onSuccess: (organizationProfile) => {
          idempotencyKeyStorage.deleteKey()
          reset(data)

          if (pathname === pathCreateOrganization) {
            navigate({ to: '/organization', replace: true })
            return
          }

          activateOnboardingOrganization(
            { organizationId: organizationProfile.organization.id },
            {
              onSuccess: () => {
                void refetchAppSession()
              },
              onError: (activateOnboardingOrganizationError) => {
                toaster.error({
                  title: 'Ops! Não foi possível ativar a organização.',
                  description: activateOnboardingOrganizationError.message,
                })
              },
            },
          )
        },
        onError: (error) => {
          setError('root', { type: 'manual', message: error.message })
        },
      },
    )
  }

  return {
    control,
    errors,
    isPendingCreateOrganizationProfile,
    register,
    handleSubmit,
    handleCreateOrganizationProfile,
    syncNameFromTradeName,
  }
}
