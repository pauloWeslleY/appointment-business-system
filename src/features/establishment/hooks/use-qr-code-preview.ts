import { useEffect, useRef } from 'react'

export function useQrCodePreview(qrCodeFile: File | null | undefined) {
  const qrCodePreviewImageRef = useRef<HTMLImageElement>(null)
  useEffect(() => {
    if (!qrCodeFile) {
      return
    }

    const qrCodePreviewUrl = URL.createObjectURL(qrCodeFile)
    if (qrCodePreviewImageRef.current) {
      qrCodePreviewImageRef.current.src = qrCodePreviewUrl
    }

    return () => URL.revokeObjectURL(qrCodePreviewUrl)
  }, [qrCodeFile])

  return qrCodePreviewImageRef
}
