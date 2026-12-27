import { type LinkProps } from '@tanstack/react-router'
import z from 'zod'

import { takeSubscriptionLoginReturn } from '@/features/subscriptions/services/subscription-login-return'

import { env } from '../config/env'

const DEFAULT_CALLBACK_URL: LinkProps['to'] = '/establishment'

export const redirectSignInGoogleUrl = () =>
  `${env.VITE_WEB_URL}${DEFAULT_CALLBACK_URL}`

export const redirectSignInUrl = () => {
  const returnTo = takeSubscriptionLoginReturn(sessionStorage)
  return returnTo ?? DEFAULT_CALLBACK_URL
}

export const customerAreaUrl = (url: string) => {
  const customerAreaUrlValidation = z
    .string({
      error: 'CUSTOMER_AREA_URL is required',
    })
    .nonempty()
    .safeParse(url)

  if (!customerAreaUrlValidation.success) {
    throw new Error(z.prettifyError(customerAreaUrlValidation.error))
  }

  return `${env.VITE_CUSTOMER_AREA_URL}${customerAreaUrlValidation.data}`
}
