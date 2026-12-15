import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { eliminarAlbum } from './api.js'

export default function BotonEliminarAlbum({ album }) {
  const navigate = useNavigate()
  const [eliminando, setEliminando] = useState(false)
  const [error, setError] = useState('')

  async function borrar() {
    const confirmado = window.confirm(
      `¿Eliminar «${album.titulo}»? También se borrarán sus ediciones.`
    )
    if (!confirmado) return

    setEliminando(true)
    setError('')

    try {
      await eliminarAlbum(album.id)
      navigate('/', { replace: true })
    } catch {
      setError('No se pudo completar el borrado. Vuelve a intentarlo.')
      setEliminando(false)
    }
  }

  return (
    <div className="my-2">
      <button
        type="button"
        onClick={borrar}
        disabled={eliminando}
        className="rounded bg-red-700 px-4 py-2 text-white disabled:opacity-60"
      >
        {eliminando ? 'Eliminando…' : 'Eliminar álbum'}
      </button>
      {error && <p role="alert" className="mt-2 text-red-700">{error}</p>}
    </div>
  )
}

