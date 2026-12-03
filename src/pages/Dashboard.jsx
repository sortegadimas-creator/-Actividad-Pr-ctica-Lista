import { useState } from 'react'
import { useNavigate } from 'react-router'

function Dashboard() {
  const navigate = useNavigate()
  const [tareas, setTareas] = useState([
    { id: 1, texto: 'Revisar la actividad de React' },
    { id: 2, texto: 'Grabar el video de la práctica' },
  ])
  const [nuevaTarea, setNuevaTarea] = useState('')
  const [error, setError] = useState('')

  const handleAgregar = (e) => {
    e.preventDefault()

    // Validación: no permitir tareas vacías
    if (nuevaTarea.trim() === '') {
      setError('Escribe una tarea antes de agregarla.')
      return
    }

    const tareaObjeto = { id: Date.now(), texto: nuevaTarea.trim() }

    // Actualización inmutable: se crea un arreglo nuevo con el operador spread
    setTareas([...tareas, tareaObjeto])
    setNuevaTarea('')
    setError('')
  }

  const handleEliminar = (id) => {
    // Se crea un arreglo nuevo sin la tarea eliminada
    setTareas(tareas.filter((tarea) => tarea.id !== id))
  }

  return (
    <>
      <header className="header">
        <span className="logo">Dashboard</span>
        <button type="button" className="btn btn-outline" onClick={() => navigate('/login')}>
          Cerrar sesión
        </button>
      </header>

      <main className="container">
        <section className="kpi card">
          <span className="kpi-label">Tareas registradas</span>
          <span className="kpi-value" key={tareas.length}>
            {tareas.length}
          </span>
        </section>

        <section className="card">
          <h2>Gestor de pendientes</h2>

          <form className="task-form" onSubmit={handleAgregar} noValidate>
            <label htmlFor="nueva-tarea">Nueva tarea</label>
            <div className="task-row">
              <input
                id="nueva-tarea"
                type="text"
                value={nuevaTarea}
                onChange={(e) => setNuevaTarea(e.target.value)}
                placeholder="Ej. Estudiar para el examen"
              />
              <button type="submit" className="btn">
                Agregar
              </button>
            </div>
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}
          </form>

          {tareas.length === 0 ? (
            <p className="empty">No tienes tareas pendientes.</p>
          ) : (
            <ul className="tasks">
              {tareas.map((tarea) => (
                <li key={tarea.id} className="task-item">
                  <span>{tarea.texto}</span>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => handleEliminar(tarea.id)}
                    aria-label={`Eliminar tarea: ${tarea.texto}`}
                  >
                    Eliminar
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </>
  )
}

export default Dashboard
