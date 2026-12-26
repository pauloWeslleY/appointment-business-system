import { Box, For, HStack, Portal, Select, Spinner } from '@chakra-ui/react'

import { Field } from '@/components/ui/field'
import {
  contentCss,
  inputFieldCss,
  menuItemCss,
} from '@/theme/styles/global-styles'

import { useFieldServiceCategory } from '../hooks/use-field-service-category'

const FieldServiceCategory = () => {
  const {
    serviceCategoryError,
    serviceCategoryCollection,
    selectedServiceCategoryIds,
    isLoadingActiveServiceCategories,
    isSavedServiceCategoryInactive,
    fieldServiceCategory,
    changeServiceCategory,
  } = useFieldServiceCategory()

  return (
    <Field
      required
      label="Categoria"
      invalid={Boolean(serviceCategoryError)}
      errorText={serviceCategoryError?.message}
      helperText={
        isSavedServiceCategoryInactive
          ? 'A categoria atual está inativa. Para alterá-la, selecione uma categoria ativa.'
          : undefined
      }
    >
      <Select.Root
        size="sm"
        collection={serviceCategoryCollection}
        w="full"
        name={fieldServiceCategory.name}
        value={selectedServiceCategoryIds}
        onValueChange={({ value }) => changeServiceCategory(value)}
        onInteractOutside={fieldServiceCategory.onBlur}
      >
        <Select.HiddenSelect aria-label="Categoria do serviço" />
        <Select.Control>
          <Select.Trigger {...inputFieldCss}>
            <Select.ValueText placeholder="Selecione a categoria" />
          </Select.Trigger>
          <Select.IndicatorGroup>
            {isLoadingActiveServiceCategories && <Spinner size="xs" />}
            <Select.Indicator />
          </Select.IndicatorGroup>
        </Select.Control>
        <Portal>
          <Select.Positioner>
            <Select.Content css={contentCss}>
              <For
                each={serviceCategoryCollection.items}
                fallback={
                  <Box px="2" py="1.5" fontSize="sm" color="fg.muted">
                    Nenhuma categoria ativa cadastrada
                  </Box>
                }
              >
                {(serviceCategoryItem) => (
                  <Select.Item
                    key={serviceCategoryItem.value}
                    item={serviceCategoryItem}
                    css={menuItemCss}
                  >
                    <HStack gap="2" minW="0">
                      <Box
                        boxSize="2"
                        flexShrink="0"
                        rounded="full"
                        bg={`${serviceCategoryItem.colorPalette}.solid`}
                      />
                      <Select.ItemText truncate>
                        {serviceCategoryItem.label}
                      </Select.ItemText>
                    </HStack>
                    <Select.ItemIndicator />
                  </Select.Item>
                )}
              </For>
            </Select.Content>
          </Select.Positioner>
        </Portal>
      </Select.Root>
    </Field>
  )
}

export default FieldServiceCategory
