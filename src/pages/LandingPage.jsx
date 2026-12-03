import { Link } from 'react-router'

// Arreglo de beneficios: cada elemento tiene un id único para usarlo como key
const beneficios = [
  {
    id: 1,
    titulo: 'Organización simple',
    descripcion: 'Anota tus pendientes en un solo lugar y no olvides ninguna tarea.',
  },
  {
    id: 2,
    titulo: 'Control en tiempo real',
    descripcion: 'El contador de tareas se actualiza al instante cada vez que agregas o eliminas una.',
  },
  {
    id: 3,
    titulo: 'Sin recargas',
    descripcion: 'Navega entre vistas sin que la página se recargue: es una aplicación SPA.',
  },
  {
    id: 4,
    titulo: 'Acceso protegido',
    descripcion: 'Entra con tu correo y contraseña para ver tu panel personal.',
  },
]

function LandingPage() {
  return (
    <>
      <header className="header">
        <span className="logo">Gestor de Tareas</span>
        <nav>
          <Link to="/login" className="nav-link">
            Iniciar Sesión
          </Link>
        </nav>
      </header>

      <main className="container">
        <section className="hero">
          <h1>Organiza tu día, una tarea a la vez</h1>
          <p>Una aplicación web sencilla para llevar el control de tus pendientes.</p>
        </section>

        <section>
          <h2 className="beneficios-titulo">Beneficios</h2>
          <ul className="beneficios">
            {beneficios.map((item) => (
              <li key={item.id} className="beneficio">
                <h3>{item.titulo}</h3>
                <p>{item.descripcion}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  )
}

export default LandingPage
