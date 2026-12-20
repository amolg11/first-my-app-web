import type { User } from '../types/auth'
import {
  apiClient,
  clearAccessToken,
  getApiError,
  setAccessToken,
} from './apiClient'

type SignInResponse = {
  accessToken?: unknown
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function parseUser(value: unknown): User {
  if (!isRecord(value)) {
    throw new Error('The server returned invalid user details.')
  }

  const { id, name, email, createdAt } = value
  if (
    (typeof id !== 'string' && typeof id !== 'number') ||
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    (createdAt !== undefined && typeof createdAt !== 'string')
  ) {
    throw new Error('The server returned invalid user details.')
  }

  return {
    id: String(id),
    name,
    email,
    ...(typeof createdAt === 'string' ? { createdAt } : {}),
  }
}

export const authService = {
  async signUp(name: string, email: string, password: string): Promise<void> {
    try {
      await apiClient.post('/auth/signup', {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
      })
    } catch (error) {
      throw getApiError(error)
    }
  },

  async signIn(email: string, password: string): Promise<User> {
    clearAccessToken()

    try {
      const response = await apiClient.post<SignInResponse>(
        '/auth/signin',
        {
          email: email.trim().toLowerCase(),
          password,
        },
      )

      if (typeof response.data.accessToken !== 'string' || !response.data.accessToken) {
        throw new Error('The server did not return an access token.')
      }

      setAccessToken(response.data.accessToken)
      const userResponse = await apiClient.get<unknown>('/auth/me')
      return parseUser(userResponse.data)
    } catch (error) {
      clearAccessToken()
      throw getApiError(error)
    }
  },

  signOut() {
    clearAccessToken()
  },
}
