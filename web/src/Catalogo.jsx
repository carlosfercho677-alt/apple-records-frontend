import { useEffect, useState } from 'react'
import { obtenerAlbums } from './api.js'
import { Link } from 'react-router-dom'

export default function Catalogo() {
  const [albums, setAlbums] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let activo = true

    obtenerAlbums()
      .then((datos) => {
        if (activo) setAlbums(datos)
      })
      .catch(() => {
        if (activo) setError('No se pudo cargar el catálogo de álbumes.')
      })

    return () => {
      activo = false
    }
  }, [])

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold">Catálogo de álbumes</h1>
      <Link
  to="/albums/nuevo"
  className="my-4 inline-block rounded bg-green-800 px-4 py-2 text-white"
>
  + Añadir álbum
</Link>

      {error && <p role="alert">{error}</p>}
      {!error && albums === null && <p>Cargando álbumes…</p>}
      {albums?.length === 0 && <p>El catálogo está vacío.</p>}
      <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
  {albums?.map((album) => (
    <li key={album.id} className="overflow-hidden rounded-lg border border-gray-200">
      {album.portada_url ? (
        <img
          src={album.portada_url}
          alt={`Portada de ${album.titulo}`}
          className="aspect-square w-full object-contain"
        />
      ) : (
        <div className="flex aspect-square items-center justify-center bg-green-50 text-green-800">
          Sin portada
        </div>
      )}

      <div className="p-4">
        <h2 className="text-lg font-bold">
  <Link to={`/albums/${album.id}`} className="hover:underline">
    {album.titulo}
  </Link>
</h2>
     
        <p>{album.artista}</p>
        <p className="text-sm text-gray-600">{album.anio}</p>
      </div>
    </li>
  ))}
</ul>

      
    </main>
  )
}