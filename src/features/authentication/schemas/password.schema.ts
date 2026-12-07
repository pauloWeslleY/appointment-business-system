import z from 'zod'

import { PASSWORD_REQUIREMENTS } from '@/shared/constants/password-requirements'
import { PASSWORD_MAX_LENGTH } from '@/shared/utils/regex-password-requirement'

export const InputPasswordSchema = z
  .string()
  .trim()
  .max(PASSWORD_MAX_LENGTH, `Use no máximo ${PASSWORD_MAX_LENGTH} caracteres`)
  .superRefine((value, ctx) => {
    for (const requirement of PASSWORD_REQUIREMENTS) {
      if (!requirement.isMet(value)) {
        ctx.addIssue({
          code: 'custom',
          message: `A senha deve atender ao seguinte critério: ${requirement.label}`,
        })
      }
    }
  })
