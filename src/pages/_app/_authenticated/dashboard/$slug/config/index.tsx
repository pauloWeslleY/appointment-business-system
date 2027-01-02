import { Box, defineStyle, For, Icon, Tabs } from '@chakra-ui/react'
import { createFileRoute, redirect } from '@tanstack/react-router'
import {
  ClipboardIcon,
  LinkIcon,
  MapPin,
  PaletteIcon,
  PencilIcon,
  Settings2,
  UploadCloud,
  UsersRoundIcon,
} from 'lucide-react'
import { parseAsStringLiteral, useQueryState } from 'nuqs'
import z from 'zod'

import Header from '@/components/layout/header'
import SummaryEstablishment from '@/features/establishment/components/summary-establishment'
import {
  MENU_SETTINGS_ESTABLISHMENT,
  MenuSettingsEstablishment,
  type MenuSettingsEstablishmentType,
} from '@/features/establishment/constants/menu-tab-establishment-update'
import EstablishmentColorsSettingsPage from '@/features/establishment/pages/establishment-colors-settings.page'
import EstablishmentLinksSettingsPage from '@/features/establishment/pages/establishment-links-settings.page'
import EstablishmentStaffingModeSettingsPage from '@/features/establishment/pages/establishment-staffing-mode-settings.page'
import FormUpdateEstablishmentPage from '@/features/establishment/pages/form-update-establishment.page'
import FormUpdateEstablishmentAddressPage from '@/features/establishment/pages/form-update-establishment-address.page'
import UploadImageEstablishment from '@/features/establishment/pages/upload-image-establishment.page'
import { cardSectionCss } from '@/theme/styles/global-styles'

export const Route = createFileRoute(
  '/_app/_authenticated/dashboard/$slug/config/',
)({
  validateSearch: z.object({
    tab: z.enum(MENU_SETTINGS_ESTABLISHMENT).optional().catch(undefined),
  }),
  beforeLoad: ({ search, params }) => {
    if (!search.tab) {
      throw redirect({
        to: '/dashboard/$slug/config',
        params: {
          slug: params.slug,
        },
        search: (prev) => ({
          ...prev,
          tab: MenuSettingsEstablishment.SUMMARY,
        }),
      })
    }
  },
  component: EstablishmentSettingsPage,
  head: () => ({
    meta: [
      {
        title: 'Configurações do Estabelecimento | Agendros',
      },
    ],
  }),
})

const tabsContentStyle = defineStyle({
  w: 'full',
  border: '1px solid',
  ...cardSectionCss,
})

function EstablishmentSettingsPage() {
  const [tabConfigEstablishment, setTabConfigEstablishment] = useQueryState(
    'tab',
    parseAsStringLiteral(MENU_SETTINGS_ESTABLISHMENT).withDefault(
      MenuSettingsEstablishment.SUMMARY,
    ),
  )

  const { member } = Route.useRouteContext()
  const establishmentSlug = Route.useParams({
    select: (params) => params.slug,
  })

  return (
    <Box spaceY={{ base: '4', lg: '8' }} pb="4">
      <Header.Root>
        <Header.Icon icon={Settings2} />
        <Header.Title>Configurações</Header.Title>
      </Header.Root>

      <Tabs.Root
        size="sm"
        value={tabConfigEstablishment}
        onValueChange={(tabsValueChange) =>
          setTabConfigEstablishment(
            tabsValueChange.value as MenuSettingsEstablishmentType,
          )
        }
        w={{
          base: 'full',
          md: 'auto',
        }}
      >
        <Tabs.List
          aria-label="Menu de settings"
          borderColor={{
            _light: 'gray.100',
            _dark: 'slate.900',
          }}
          mb="2"
          mx={{
            base: '0',
            lg: '1.5',
          }}
          display="flex"
          alignItems={{
            base: 'center',
            md: 'flex-start',
          }}
          w={{
            base: 'full',
            md: 'auto',
          }}
          overflowX={{
            base: 'scroll',
            md: 'initial',
          }}
          px={{
            base: '2',
            md: '0',
          }}
        >
          <For
            each={[
              {
                label: 'Resumo',
                value: MenuSettingsEstablishment.SUMMARY,
                icon: ClipboardIcon,
              },
              {
                label: 'Editar',
                value: MenuSettingsEstablishment.EDIT,
                icon: PencilIcon,
              },
              {
                label: 'Upload',
                value: MenuSettingsEstablishment.UPLOAD,
                icon: UploadCloud,
              },
              {
                label: 'Links',
                value: MenuSettingsEstablishment.LINKS,
                icon: LinkIcon,
              },
              {
                label: 'Cores',
                value: MenuSettingsEstablishment.COLORS,
                icon: PaletteIcon,
              },
              {
                label: 'Endereço',
                value: MenuSettingsEstablishment.ADDRESS,
                icon: MapPin,
              },
              {
                label: 'Operação',
                value: MenuSettingsEstablishment.STAFFING_MODE,
                icon: UsersRoundIcon,
              },
            ]}
          >
            {(item) => (
              <Tabs.Trigger
                key={item.value}
                value={item.value}
                justifyContent="center"
                minW={{
                  base: '28',
                  lg: 'initial',
                }}
              >
                <Icon
                  as={item.icon}
                  boxSize="4"
                  color={{
                    _light: 'sea.700',
                    _dark: 'sea.300',
                  }}
                />
                {item.label}
              </Tabs.Trigger>
            )}
          </For>
        </Tabs.List>

        <For
          each={[
            {
              key: MenuSettingsEstablishment.SUMMARY,
              content: <SummaryEstablishment />,
            },
            {
              key: MenuSettingsEstablishment.EDIT,
              content: (
                <FormUpdateEstablishmentPage
                  establishmentSlug={establishmentSlug}
                />
              ),
            },
            {
              key: MenuSettingsEstablishment.UPLOAD,
              content: (
                <UploadImageEstablishment
                  establishmentSlug={establishmentSlug}
                />
              ),
            },
            {
              key: MenuSettingsEstablishment.LINKS,
              content: (
                <EstablishmentLinksSettingsPage
                  establishmentSlug={establishmentSlug}
                  memberContext={member.memberContext}
                />
              ),
            },
            {
              key: MenuSettingsEstablishment.COLORS,
              content: (
                <EstablishmentColorsSettingsPage
                  establishmentSlug={establishmentSlug}
                  memberContext={member.memberContext}
                />
              ),
            },
            {
              key: MenuSettingsEstablishment.ADDRESS,
              content: (
                <FormUpdateEstablishmentAddressPage
                  establishmentSlug={establishmentSlug}
                  member={member.memberContext}
                />
              ),
            },
            {
              key: MenuSettingsEstablishment.STAFFING_MODE,
              content: <EstablishmentStaffingModeSettingsPage />,
            },
          ]}
        >
          {(item) => (
            <Tabs.Content key={item.key} value={item.key} {...tabsContentStyle}>
              {item.content}
            </Tabs.Content>
          )}
        </For>
      </Tabs.Root>
    </Box>
  )
}
