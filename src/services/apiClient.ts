import axios from 'axios'

const apiOrigin = (import.meta.env.VITE_API_ORIGIN ?? '').replace(/\/+$/, '')

export const apiClient = axios.create({
  baseURL: `${apiOrigin}/firstmyapp`,
  timeout: 10000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

let accessToken: string | null = null

export function setAccessToken(token: string) {
  accessToken = token
}

export function clearAccessToken() {
  accessToken = null
}

apiClient.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.set('Authorization', `Bearer ${accessToken}`)
  }

  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      clearAccessToken()
    }

    return Promise.reject(error)
  },
)

type ErrorResponseBody = {
  message?: unknown
  code?: unknown
}

export class ApiError extends Error {
  readonly status?: number
  readonly code?: string

  constructor(message: string, status?: number, code?: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

export function getApiError(error: unknown): ApiError {
  if (axios.isAxiosError<ErrorResponseBody>(error)) {
    const body = error.response?.data
    const message =
      typeof body?.message === 'string'
        ? body.message
        : error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT'
          ? 'The request timed out. Please try again.'
          : error.response
            ? 'The request could not be completed. Please try again.'
            : 'Could not reach the server. Please try again.'
    const code = typeof body?.code === 'string' ? body.code : undefined

    return new ApiError(message, error.response?.status, code)
  }

  if (error instanceof Error) {
    return new ApiError(error.message)
  }

  return new ApiError('Something went wrong. Please try again.')
}
