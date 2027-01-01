import axios, { isAxiosError } from 'axios'

const authApi = axios.create({
  baseURL: 'https://ecommerce.routemisr.com/api/v1/auth',
  timeout: 15000,
})

type SignInData = {
  email: string
  password: string
}

type SignUpData = SignInData & {
  name: string
  rePassword: string
  phone: string
}

export async function signIn(credentials: SignInData) {
  const { data } = await authApi.post<{ token?: unknown }>('/signin', credentials)

  if (typeof data?.token !== 'string' || !data.token.trim()) {
    throw new Error('The sign-in response did not include a session token.')
  }

  return data.token
}

export async function signUp(fields: SignUpData) {
  await authApi.post('/signup', fields)
}

export function getAuthError(error: unknown, fallback: string) {
  if (isAxiosError<{ message?: unknown }>(error)) {
    if (!error.response) {
      return 'Could not reach Cartify’s sign-in service. Please try again.'
    }
    const message = error.response.data?.message
    if (typeof message === 'string' && message.trim()) return message
  }

  return fallback
}
