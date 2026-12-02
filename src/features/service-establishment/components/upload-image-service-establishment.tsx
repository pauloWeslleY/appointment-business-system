import { Box, FileUpload, Icon } from '@chakra-ui/react'
import { Upload } from 'lucide-react'

import FileUploadCardItem from '@/components/file-upload-item'
import { Field } from '@/components/ui/field'
import {
  ACCEPTED_IMAGE_TYPES,
  MAX_IMAGE_SIZE,
} from '@/shared/constants/files-config'

import { useUploadImageServiceEstablishment } from '../hooks/use-upload-file-service-establishment'

const UploadImageServiceEstablishment = () => {
  const { errors, acceptedServiceImages, changeServiceImage } =
    useUploadImageServiceEstablishment()

  return (
    <Field
      label="Imagem do serviço"
      invalid={Boolean(errors.image)}
      errorText={errors.image?.message}
    >
      <FileUpload.Root
        alignItems="stretch"
        rounded="xl"
        maxFiles={1}
        maxFileSize={MAX_IMAGE_SIZE}
        accept={[...ACCEPTED_IMAGE_TYPES]}
        acceptedFiles={acceptedServiceImages}
        onFileChange={changeServiceImage}
      >
        <FileUpload.HiddenInput />
        <FileUpload.Dropzone
          rounded="xl"
          bg="gray.700/10"
          borderColor={{ _light: 'gray.200', _dark: 'secondary.500/20' }}
        >
          <Icon size="md" color="fg.muted">
            <Upload />
          </Icon>
          <FileUpload.DropzoneContent>
            <Box>Arraste a imagem ou clique para selecionar</Box>
            <Box color="fg.muted">JPG, PNG ou WebP de até 5 MB</Box>
          </FileUpload.DropzoneContent>
        </FileUpload.Dropzone>

        <FileUpload.ItemGroup mt="1" gap="2">
          <FileUpload.Context>
            {({ acceptedFiles }) =>
              acceptedFiles.map((file) => (
                <FileUploadCardItem key={file.name} file={file} />
              ))
            }
          </FileUpload.Context>
        </FileUpload.ItemGroup>
      </FileUpload.Root>
    </Field>
  )
}

export default UploadImageServiceEstablishment
