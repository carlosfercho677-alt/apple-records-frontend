import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { obtenerFormatos } from './api.js'

export default function MenuFormatos() {
  const [formatos, setFormatos] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    obtenerFormatos()
      .then(setFormatos)
      .catch(() => setError('No se pudieron cargar los formatos.'))
  }, [])

  const estiloEnlace = ({ isActive }) =>
    `rounded-lg px-4 py-2 transition-colors ${
      isActive
        ? 'text-white'
        : 'text-white hover:text-[#84C225]'
    }`

  return (
    <header className="bg-[#121212] text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">

        <NavLink to="/" className="flex items-center gap-3">
          <img
  src="/logo.png"
  alt="Logo Apple Records"
  className="h-9 w-9 object-contain"
/>
          <span className="text-2xl font-bold text-[#84C225]">
            Apple Records
          </span>
        </NavLink>

        <nav className="flex flex-wrap items-center gap-2">
          <NavLink to="/" end className={estiloEnlace}>
            Inicio
          </NavLink>

          {formatos.map((formato) => (
            <NavLink
              key={formato.id}
              to={`/formatos/${formato.id}`}
              className={estiloEnlace}
            >
              {formato.nombre}
            </NavLink>
          ))}
        </nav>

        {error && <p className="text-red-700">{error}</p>}
      </div>
    </header>
  )
}