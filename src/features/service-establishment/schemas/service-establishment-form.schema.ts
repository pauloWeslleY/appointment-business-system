import { z } from 'zod'

import {
  ACCEPTED_IMAGE_TYPES,
  MAX_IMAGE_SIZE,
} from '@/shared/constants/files-config'

import { MAX_MINUTES_UP_TO_ONE_HOUR } from '../constants/max-minutes-to-one-hours'
import { serviceDurationTypeOptions } from '../helpers/service-duration-types'
import { ServiceDurationTypes } from '../types/services-duration.type'

const MAX_MINUTES_WITH_HOURS = 59

export const ServiceEstablishmentFormSchema = z
  .object({
    name: z.string().trim().min(1, 'O nome é obrigatório'),
    description: z.string().trim().min(1, 'A descrição é obrigatória'),
    categoryId: z.uuid('Selecione a categoria do serviço'),
    servicePriceInCents: z
      .number()
      .min(0, 'O preço não pode ser negativo')
      .max(21474836.47, 'Preço acima do limite permitido'),
    durationType: z.enum(serviceDurationTypeOptions, {
      error: (issue) =>
        issue.input === undefined
          ? 'O tipo de duração é obrigatório'
          : 'Tipo de duração inválido',
    }),
    durationInHours: z
      .number({ error: 'Informe a duração do serviço em horas' })
      .int('A duração deve ser em horas inteiras')
      .min(0, 'A duração deve ser de pelo menos 0 horas')
      .max(24, 'A duração não pode ultrapassar 24 horas'),
    durationInMinutes: z
      .number({ error: 'Informe a duração do serviço em minutos' })
      .int('A duração deve ser em minutos inteiros')
      .max(
        MAX_MINUTES_UP_TO_ONE_HOUR,
        'A duração não pode ultrapassar 60 minutos',
      ),
    image: z
      .instanceof(File)
      .nullable()
      .refine(
        (file) => !file || file.size <= MAX_IMAGE_SIZE,
        'A imagem deve possuir no máximo 5 MB',
      )
      .refine(
        (file) =>
          !file ||
          ACCEPTED_IMAGE_TYPES.includes(
            file.type as (typeof ACCEPTED_IMAGE_TYPES)[number],
          ),
        'Utilize uma imagem JPG, PNG ou WebP',
      ),
  })
  .refine(
    (data) => {
      if (data.durationType !== ServiceDurationTypes.MORE_THAN_ONE_HOUR) {
        return true
      }
      return data.durationInHours <= MAX_MINUTES_WITH_HOURS
    },
    {
      message: 'As horas devem ser maiores que 0',
      path: ['durationInHours'],
    },
  )
  .refine(
    (data) => {
      if (data.durationType !== ServiceDurationTypes.UP_TO_ONE_HOUR) {
        return true
      }
      return data.durationInMinutes <= MAX_MINUTES_UP_TO_ONE_HOUR
    },
    {
      message: 'Os minutos devem ser menores ou iguais a 59',
      path: ['durationInMinutes'],
    },
  )
