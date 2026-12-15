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
    <div>
      <button
        type="button"
        onClick={borrar}
        disabled={eliminando}
        className="font-medium text-red-700 hover:underline disabled:opacity-60"
      >
        {eliminando ? 'Eliminando...' : 'Eliminar'}
      </button>

      {error && <p role="alert" className="text-red-700">{error}</p>}
    </div>
  )
}