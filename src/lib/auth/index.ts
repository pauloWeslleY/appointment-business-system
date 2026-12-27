import {
  emailOTPClient,
  inferAdditionalFields,
  magicLinkClient,
  organizationClient,
} from 'better-auth/client/plugins'
import { createAuthClient } from 'better-auth/react'

import { env } from '@/shared/config/env'

export const authClient = createAuthClient({
  baseURL: `${env.VITE_API_URL.replace(/\/$/, '')}/api/auth`,
  plugins: [
    magicLinkClient(),
    emailOTPClient(),
    organizationClient(),
    inferAdditionalFields({
      user: {
        status: {
          type: ['pending', 'active', 'inactive', 'blocked'],
          required: false,
          input: false,
        },
        lastLoginAt: {
          type: 'date',
          required: false,
          input: false,
        },
      },
    }),
  ],
})
