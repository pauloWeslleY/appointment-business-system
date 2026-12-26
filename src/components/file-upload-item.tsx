import { FileUpload, Flex, Image } from '@chakra-ui/react'
import { FileText, TrashIcon } from 'lucide-react'

import { imgThumbnailCss } from '@/theme/styles/global-styles'

import { Tooltip } from './ui/tooltip'

interface FileUploadCardItemProps {
  file: File
}

const FileUploadCardItem = ({ file }: FileUploadCardItemProps) => {
  const imageType = new Set(['image/jpeg', 'image/png', 'image/gif'])
  const isImage = imageType.has(file.type)
  const urlFileImage = isImage ? URL.createObjectURL(file) : null

  return (
    <FileUpload.Item
      file={file}
      px="4"
      py="3"
      rounded="lg"
      borderWidth="1px"
      borderColor={{ _light: 'secondary.300', _dark: 'secondary.500/50' }}
      bg={{ _light: 'secondary.200', _dark: 'secondary.700' }}
      color={{ _light: 'gray.900', _dark: 'white' }}
      display="flex"
      alignItems="center"
    >
      <Flex alignItems="center" gap="3" flex="1">
        {urlFileImage && (
          <Image
            src={urlFileImage}
            alt={file.name}
            boxSize="12"
            objectFit="cover"
            css={imgThumbnailCss}
          />
        )}

        {!urlFileImage && <FileText size={18} />}

        <FileUpload.ItemName
          flex="1"
          minW="0"
          overflow="hidden"
          textOverflow="ellipsis"
          whiteSpace="nowrap"
          color={{ _light: 'slate.900', _dark: 'slate.200' }}
        />
      </Flex>

      <Tooltip
        content={`Remover ${file.name}`}
        showArrow
        positioning={{ placement: 'top-end' }}
      >
        <FileUpload.ItemDeleteTrigger
          aria-label={`Remover ${file.name}`}
          alignSelf="center"
          transition="colors"
          color="red.500"
          _hover={{ color: 'red.400' }}
        >
          <TrashIcon size={16} />
        </FileUpload.ItemDeleteTrigger>
      </Tooltip>
    </FileUpload.Item>
  )
}

export default FileUploadCardItem
