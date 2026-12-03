import { Link } from 'react-router'

function NotFound() {
  return (
    <main className="container narrow center">
      <h1 className="code-404">404</h1>
      <h2>La página no existe</h2>
      <p>La dirección que buscas no se encuentra en esta aplicación.</p>
      <Link to="/" className="btn">
        Volver a la Landing Page
      </Link>
    </main>
  )
}

export default NotFound
