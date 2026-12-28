import { useEffect, useRef, useState } from 'react'
import { useFormContext } from 'react-hook-form'

import { toaster } from '@/components/ui/toaster'

import type { EstablishmentLinksForm } from '../types/establishment-links-form.type'
import { createQrCodeImageFile } from '../utils/qr-code-image'

interface UseEstablishmentPaymentQrCodeParams {
  establishmentLinksScopeIdentity: string
  isSavingEstablishmentLinks: boolean
}

export function useEstablishmentPaymentQrCode({
  establishmentLinksScopeIdentity,
  isSavingEstablishmentLinks,
}: UseEstablishmentPaymentQrCodeParams) {
  const establishmentLinksForm = useFormContext<EstablishmentLinksForm>()
  const [isGeneratingPaymentQrCode, setIsGeneratingPaymentQrCode] =
    useState(false)
  const paymentQrCodeFrameRef = useRef<SVGSVGElement>(null)
  const generatedQrCodePaymentLink = useRef<string | undefined>(undefined)
  const activeEstablishmentLinksScopeIdentity = useRef(
    establishmentLinksScopeIdentity,
  )

  useEffect(() => {
    activeEstablishmentLinksScopeIdentity.current =
      establishmentLinksScopeIdentity
    generatedQrCodePaymentLink.current = undefined
  }, [establishmentLinksScopeIdentity])

  async function generatePaymentQrCode() {
    if (
      !paymentQrCodeFrameRef.current ||
      isGeneratingPaymentQrCode ||
      isSavingEstablishmentLinks
    ) {
      return
    }

    const qrCodeGenerationScopeIdentity =
      activeEstablishmentLinksScopeIdentity.current

    setIsGeneratingPaymentQrCode(true)

    try {
      const generatedQrCodeFile = await createQrCodeImageFile(
        paymentQrCodeFrameRef.current,
      )

      if (
        activeEstablishmentLinksScopeIdentity.current !==
        qrCodeGenerationScopeIdentity
      ) {
        return
      }

      generatedQrCodePaymentLink.current = establishmentLinksForm
        .getValues('paymentLink')
        .trim()
      establishmentLinksForm.setValue('paymentQrCodeUrl', '', {
        shouldDirty: true,
      })
      establishmentLinksForm.setValue('qrCodeFile', generatedQrCodeFile, {
        shouldDirty: true,
        shouldValidate: true,
      })

      toaster.success({
        title: 'QR Code gerado. Salve para publicar a imagem.',
      })
    } catch (qrCodeGenerationError) {
      toaster.error({
        title: 'Não foi possível gerar o QR Code.',
        description:
          qrCodeGenerationError instanceof Error
            ? qrCodeGenerationError.message
            : 'Tente novamente.',
      })
    } finally {
      setIsGeneratingPaymentQrCode(false)
    }
  }

  function changePaymentLink(paymentLink: string) {
    establishmentLinksForm.setValue('paymentLink', paymentLink, {
      shouldDirty: true,
      shouldValidate: true,
    })

    const hasGeneratedQrCode =
      Boolean(generatedQrCodePaymentLink.current) &&
      Boolean(establishmentLinksForm.getValues('qrCodeFile'))
    const isQrCodeFromDifferentPaymentLink =
      generatedQrCodePaymentLink.current !== paymentLink.trim()

    if (!hasGeneratedQrCode || !isQrCodeFromDifferentPaymentLink) {
      return
    }

    establishmentLinksForm.setValue('qrCodeFile', null, {
      shouldDirty: true,
      shouldValidate: true,
    })

    generatedQrCodePaymentLink.current = undefined
    toaster.info({ title: 'O link foi alterado. Gere novamente o QR Code.' })
  }

  function changePaymentQrCodeFile(selectedQrCodeFile: File | null) {
    generatedQrCodePaymentLink.current = undefined
    establishmentLinksForm.setValue('qrCodeFile', selectedQrCodeFile, {
      shouldDirty: true,
      shouldValidate: true,
    })
  }

  return {
    paymentQrCodeFrameRef,
    isGeneratingPaymentQrCode,
    generatePaymentQrCode,
    changePaymentLink,
    changePaymentQrCodeFile,
  }
}
