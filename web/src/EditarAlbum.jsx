import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { obtenerAlbum } from './api.js'
import CrearAlbum from './CrearAlbum.jsx'

export default function EditarAlbum() {
  const { id } = useParams()
  const [album, setAlbum] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let activo = true

    obtenerAlbum(id)
      .then((datos) => {
        if (activo) setAlbum(datos)
      })
      .catch((fallo) => {
        if (activo) setError(fallo.message)
      })

    return () => {
      activo = false
    }
  }, [id])

  if (error) {
    return (
      <main className="p-6">
        <Link to="/" className="underline">← Volver al catálogo</Link>
        <p role="alert">{error}</p>
      </main>
    )
  }

  if (!album) {
    return <p className="p-6">Cargando álbum…</p>
  }

  return <CrearAlbum key={album.id} albumInicial={album} />
}