import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '../../context/auth'
import { getAuthError, signIn } from './authApi'
import { loginSchema, type LoginValues } from '../../schema/authSchemas'
import { AuthPage, SocialButtons } from '../../Layouts/AuthLayout'
import ApiLoader from '../Shared/ApiLoader';
import { toast } from '@heroui/react'

export default function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')
  const { state } = useLocation()
  const accountCreated = state?.accountCreated === true
  const navigate = useNavigate()
  const { updateToken } = useAuth()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    mode: 'onChange',
    defaultValues: { email: '', password: '', remember: false },
  })

  async function onSubmit({ remember, ...credentials }: LoginValues) {
    setMessage('')
    try {
      const token = await signIn(credentials)
      updateToken(token, remember)
      toast.success('Signed in successfully!')
      navigate('/products', { replace: true })
    } catch (error) {
      setMessage(getAuthError(error, 'Unable to sign in. Please try again.'))
      toast.danger(getAuthError(error, 'Unable to sign in. Please try again.'))
    }
  }

  return (
    <AuthPage title="Welcome back" subtitle="Sign in to continue shopping with Cartify" intro={
      <>
        <h2>Fresh groceries, all in one cart</h2>
        <p>Find your daily favorites and discover something fresh for your next shop.</p>
      </>
    }>
      <SocialButtons onSelect={(provider : any) => setMessage(`${provider} sign-in is unavailable.`)} />
      {accountCreated && <p role="status" className="text-success">Account created. Sign in to continue.</p>}
      <form className="auth-form" noValidate onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="login-email">Email address</label>
          <input className="form-control" id="login-email" {...register('email')} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'login-email-error' : undefined} type="email" autoComplete="username" placeholder="you@example.com" required />
          {errors.email && <p className="invalid-feedback d-block mb-0" id="login-email-error">{errors.email.message}</p>}
        </div>
        <div>
          <div className="d-flex justify-content-between gap-2">
            <label htmlFor="login-password">Password</label>
            <Link to="/forgot-password">Forgot password?</Link>
          </div>
          <div className="auth-password">
            <input className="form-control" id="login-password" {...register('password')} aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? 'login-password-error' : undefined} type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter your password" required />
            <button className="btn" type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
              <i className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`} aria-hidden="true" />
            </button>
          </div>
          {errors.password && <p className="invalid-feedback d-block mb-0" id="login-password-error">{errors.password.message}</p>}
        </div>
        <div className="form-check">
          <input className="form-check-input" id="remember" {...register('remember')} type="checkbox" />
          <label className="form-check-label" htmlFor="remember">Keep me signed in</label>
        </div>
        <button className="btn auth-primary" type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
          {isSubmitting ? <ApiLoader label='Signing in' inline /> : 'Sign in'}
        </button>
      </form>
      <p role="status" className="auth-status">{message}</p>
      <p className="auth-footer">New to Cartify? <Link to="/signup">Create an account</Link></p>
    </AuthPage>
  )
}
