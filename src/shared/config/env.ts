import z from 'zod'

const envConfig = z.object({
  VITE_WEB_URL: z.url({
    error: () => ({
      message: 'Invalid WEB URL',
    }),
  }),
  VITE_API_URL: z.url({
    error: () => ({
      message: 'Invalid API URL',
    }),
  }),
  VITE_CUSTOMER_AREA_URL: z.url({
    error: () => ({
      message: 'Invalid CUSTOMER AREA URL',
    }),
  }),
  VITE_API_LOCAL_URL: z
    .url({
      error: 'Invalid API LOCAL URL',
    })
    .optional(),
})

export const env = envConfig.parse(import.meta.env)
