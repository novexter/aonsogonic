import { httpClient } from '@/api/httpClient'
import { SubsonicResponse } from '@/types/responses/subsonicResponse'

interface SetRatingResponse extends SubsonicResponse {
  error?: {
    code?: number
    message?: string
  }
}

export type SetRatingResult = { ok: true } | { ok: false; message?: string }

async function setRating(id: string, rating: number) {
  const response = await httpClient<SetRatingResponse>('/setRating', {
    method: 'GET',
    query: { id, rating },
  })

  if (response?.data.status === 'ok') return { ok: true } as const

  return {
    ok: false,
    message: response?.data.error?.message,
  } as const
}

export const rating = { setRating }
