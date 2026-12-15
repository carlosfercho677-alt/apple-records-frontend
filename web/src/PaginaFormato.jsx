import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { obtenerFormatos, obtenerEdicionesFormato } from './api.js'
import TarjetaAlbum from './TarjetaAlbum.jsx'

export default function PaginaFormato() {
  const { id } = useParams()
  const [resultado, setResultado] = useState(null)

  useEffect(() => {
    let activo = true

    Promise.all([
      obtenerFormatos(),
      obtenerEdicionesFormato(id),
    ])
      .then(([formatos, albums]) => {
        const formato = formatos.find((f) => String(f.id) === id)

        if (activo) {
          setResultado({ id, formato, albums })
        }
      })
      .catch(() => {
        if (activo) {
          setResultado({ id, error: 'No se pudieron cargar los álbumes.' })
        }
      })

    return () => {
      activo = false
    }
  }, [id])

  if (!resultado || resultado.id !== id) {
    return <p className="p-6">Cargando álbumes...</p>
  }

  if (resultado.error || !resultado.formato) {
    return (
      <p className="p-6 text-red-700">
        {resultado.error || 'Formato no encontrado.'}
      </p>
    )
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <h1 className="text-3xl font-bold text-green-900">
        Álbumes en {resultado.formato.nombre}
      </h1>

      <p className="mb-8 mt-2 text-gray-600">
        Explora los álbumes disponibles en este formato.
      </p>

      {resultado.albums.length === 0 && (
        <p>No hay álbumes en este formato.</p>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {resultado.albums.map((album) => (
          <TarjetaAlbum key={album.id} album={album} />
        ))}
      </div>
    </main>
  )
}