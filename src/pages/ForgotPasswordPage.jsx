import { useState } from 'react'
import { Link } from 'react-router-dom'
import { resetPassword } from '../services/authService'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)

    try {
      await resetPassword(email.trim())
      setMessage(
        'If an account exists for this email, a password reset link will be sent.'
      )
    } catch (err) {
      setError(err.message || 'Unable to send reset email.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <Link to="/" className="brand">Story Writing App</Link>

        <h1>Reset your password</h1>
        <p className="auth-subtitle">
          Enter your account email to request a password reset link.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="resetEmail">Email address</label>
          <input
            id="resetEmail"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            required
          />

          {error && <p className="form-error" role="alert">{error}</p>}
          {message && <p className="form-success" role="status">{message}</p>}

          <button type="submit" disabled={loading}>
            {loading ? 'Sending...' : 'Send reset link'}
          </button>
        </form>

        <p className="auth-footer">
          <Link to="/login">Back to login</Link>
        </p>
      </section>
    </main>
  )
}