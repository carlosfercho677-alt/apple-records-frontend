import { useState } from 'react'
import { eliminarEdicion } from './api.js'

export default function EliminarEdicion({ edicion, onEliminada }) {
  const [eliminando, setEliminando] = useState(false)
  const [error, setError] = useState('')

  async function borrar() {
    const confirmar = window.confirm(
      `¿Quieres eliminar la edición en ${edicion.formato}?`
    )

    if (!confirmar) return

    setEliminando(true)
    setError('')

    try {
      await eliminarEdicion(edicion.id)
      await onEliminada()
    } catch (e) {
      setError(e.message)
    } finally {
      setEliminando(false)
    }
  }

  return (
    <div className="mt-2">
      <button
        type="button"
        onClick={borrar}
        disabled={eliminando}
        className="rounded bg-red-700 px-3 py-2 text-white disabled:opacity-60"
      >
        {eliminando ? 'Eliminando...' : 'Eliminar edición'}
      </button>

      {error && <p role="alert" className="text-red-700">{error}</p>}
    </div>
  )
}