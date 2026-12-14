import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { obtenerAlbums } from './api.js'
import TarjetaAlbum from './TarjetaAlbum.jsx'

export default function Catalogo() {
  const [albums, setAlbums] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    obtenerAlbums()
      .then(setAlbums)
      .catch(() => setError('No se pudo cargar el catálogo.'))
      .finally(() => setCargando(false))
  }, [])

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">

      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-black">
            Catálogo de álbumes
          </h1>

          <p className="mt-2 text-gray-600">
            Descubre y gestiona la colección musical de Apple Records.
          </p>
        </div>

        <Link
          to="/albums/nuevo"
          className="rounded-lg bg-green-800 px-5 py-3 font-medium text-white hover:bg-green-900"
        >
          + Añadir álbum
        </Link>
      </div>

      {cargando && <p>Cargando álbumes...</p>}

      {error && <p role="alert" className="text-red-700">{error}</p>}

      {!cargando && !error && albums.length === 0 && (
        <p>No hay álbumes disponibles.</p>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {albums.map((album) => (
          <TarjetaAlbum key={album.id} album={album} />
        ))}
      </div>

    </main>
  )
}