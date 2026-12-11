import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { obtenerFormatos } from './api.js'

export default function MenuFormatos() {
  const [formatos, setFormatos] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    obtenerFormatos()
      .then(setFormatos)
      .catch(() => setError('No se pudieron cargar los formatos.'))
  }, [])

  return (
    <nav aria-label="Menú principal" className="flex flex-wrap gap-4 bg-black p-4 text-white">
      <Link to="/">Inicio</Link>

      {formatos.map((formato) => (
        <Link key={formato.id} to={`/formatos/${formato.id}`}>
          {formato.nombre}
        </Link>
      ))}

      {error && <span role="alert">{error}</span>}
    </nav>
  )
}