import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export default function Login() {
  const { user, login } = useAuth()
  const [error, setError] = useState('')

  if (user) return <Navigate to="/" replace />

  async function handleLogin() {
    setError('')
    try {
      await login()
    } catch (e) {
      if (e.code !== 'auth/popup-closed-by-user') {
        setError('Login gagal. Coba lagi, atau pastikan pop-up tidak diblokir.')
      }
    }
  }

  return (
    <div className="login">
      <h1>CCM SuperApp</h1>
      <p>Administrasi, pemeliharaan peralatan, dan refreshment SOP dalam satu login.</p>
      <button className="btn-primary" onClick={handleLogin}>
        Masuk dengan Google
      </button>
      {error && <p className="error">{error}</p>}
    </div>
  )
}
