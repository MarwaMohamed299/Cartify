import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthPage, ResetIllustration } from '../../Layouts/AuthLayout'

export default function ForgotPassword() {
  const [message, setMessage] = useState('')

  return (
    <AuthPage variant="reset" title="Forgot your password?" subtitle="Enter the email address associated with your account." intro={
      <>
        <h2>Reset your password</h2>
        <p>Use a reset code to get back into your Cartify account.</p>
        <ResetIllustration />
      </>
    }>
      <ol className="auth-steps list-unstyled" aria-label="Password reset steps">
        <li aria-current="step"><i className="fa-solid fa-envelope" aria-hidden="true" /> Email</li>
        <li><i className="fa-solid fa-key" aria-hidden="true" /> Code</li>
        <li><i className="fa-solid fa-lock" aria-hidden="true" /> Password</li>
      </ol>
      <form className="auth-form" onSubmit={(event) => {
        event.preventDefault()
        setMessage('Reset codes are unavailable until Cartify connects an authentication service.')
      }}>
        <div>
          <label htmlFor="reset-email">Email address</label>
          <input className="form-control" id="reset-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        </div>
        <button className="btn auth-primary" type="submit">Send reset code</button>
      </form>
      <p role="status" className="auth-status">{message}</p>
      <p className="auth-footer"><Link to="/login"><i className="fa-solid fa-arrow-left me-2" aria-hidden="true" />Back to sign in</Link></p>
    </AuthPage>
  )
}
