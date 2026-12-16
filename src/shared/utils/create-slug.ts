interface CreateSlugResultSuccess<T> {
  success: true
  data: T
}

interface CreateSlugResultFailure {
  success: false
  error: string
}

type Result<T> = CreateSlugResultSuccess<T> | CreateSlugResultFailure

export function createSlug(value: string): Result<string> {
  if (typeof value !== 'string' || !value.trim()) {
    return {
      success: false,
      error: 'Informe o nome para gerar o slug é obrigatório.',
    }
  }

  const slug = value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s-]+/g, '-')
    .replace(/^-+|-+$/g, '')

  if (!slug) {
    return {
      success: false,
      error: 'Não foi possível gerar um slug válido.',
    }
  }

  return {
    success: true,
    data: slug,
  }
}
