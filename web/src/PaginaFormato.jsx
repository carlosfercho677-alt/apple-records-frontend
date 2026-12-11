import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { obtenerEdicionesFormato, obtenerFormatos } from './api.js'

export default function PaginaFormato() {
  const { id } = useParams()
  const [pagina, setPagina] = useState(null)

  useEffect(() => {
    let activo = true

    async function cargarPagina() {
      try {
        const [formatos, ediciones] = await Promise.all([
          obtenerFormatos(),
          obtenerEdicionesFormato(id),
        ])

        const formato = formatos.find((item) => String(item.id) === id)
        if (!formato) throw new Error('Formato no encontrado.')

        if (activo) setPagina({ id, nombre: formato.nombre, ediciones })
      } catch (fallo) {
        if (activo) setPagina({ id, error: fallo.message })
      }
    }

    cargarPagina()
    return () => {
      activo = false
    }
  }, [id])

  if (pagina?.id !== id) return <p className="p-6">Cargando álbumes…</p>
  if (pagina.error) return <p role="alert" className="p-6">{pagina.error}</p>

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold">Álbumes en {pagina.nombre}</h1>

      {pagina.ediciones.length === 0 && (
        <p className="mt-4">Todavía no hay álbumes en este formato.</p>
      )}

      <ul className="mt-4 space-y-3">
        {pagina.ediciones.map((edicion) => (
          <li key={edicion.id}>
            <Link
              to={`/albums/${edicion.album_id}`}
              className="font-bold text-green-800 underline"
            >
              {edicion.titulo}
            </Link>
            <p>{edicion.artista} · {edicion.anio}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}