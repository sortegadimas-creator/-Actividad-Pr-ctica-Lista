import { useState } from 'react'
import { useNavigate, Link } from 'react-router'

// Credenciales estáticas SOLO para ejemplificar en clase.
// En producción la autenticación siempre se hace en el servidor (backend).
const EMAIL_DEMO = 'admin@cbtis.mx'
const PASSWORD_DEMO = '1234'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()

    // 1. Campos vacíos
    if (email.trim() === '' || password.trim() === '') {
      setError('Todos los campos son obligatorios.')
      return
    }

    // 2. Formato de correo
    if (!email.includes('@')) {
      setError('El correo debe incluir el símbolo @.')
      return
    }

    // 3. Credenciales estáticas
    if (email.trim() === EMAIL_DEMO && password === PASSWORD_DEMO) {
      setError('')
      navigate('/dashboard')
    } else {
      setError('Correo o contraseña incorrectos.')
    }
  }

  return (
    <main className="container narrow">
      <form className="card form" onSubmit={handleSubmit} noValidate>
        <h1>Iniciar Sesión</h1>

        <label htmlFor="email">Correo electrónico</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@cbtis.mx"
          autoComplete="username"
        />

        <label htmlFor="password">Contraseña</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••"
          autoComplete="current-password"
        />

        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn">
          Entrar
        </button>
        <Link to="/" className="link-back">
          Volver al inicio
        </Link>
      </form>
    </main>
  )
}

export default Login
