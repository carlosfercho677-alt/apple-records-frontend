import { useState } from 'react'
import { actualizarEdicion } from './api.js'

export default function EditarEdicion({ edicion, onActualizada }) {
  const [editando, setEditando] = useState(false)
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState('')

  async function guardar(evento) {
    evento.preventDefault()
    const datos = new FormData(evento.currentTarget)

    setGuardando(true)
    setError('')

    try {
      await actualizarEdicion(edicion.id, {
        precio: Number(datos.get('precio')),
        stock: Number(datos.get('stock')),
      })

      await onActualizada()
      setEditando(false)
    } catch (e) {
      setError(e.message)
    } finally {
      setGuardando(false)
    }
  }

  if (!editando) {
    return (
      <button
        type="button"
        onClick={() => setEditando(true)}
        className="font-medium text-green-800 hover:underline"
      >
        Editar edición
      </button>
    )
  }

  return (
    <form data-edicion="editar" onSubmit={guardar} className="mt-3 space-y-3">
      <label className="block">
        Precio (€)
        <input
          name="precio"
          type="number"
          min="0"
          step="0.01"
          defaultValue={edicion.precio}
          required
          className="w-full rounded border p-2"
        />
      </label>

      <label className="block">
        Stock
        <input
          name="stock"
          type="number"
          min="0"
          step="1"
          defaultValue={edicion.stock}
          required
          className="w-full rounded border p-2"
        />
      </label>

      {error && <p role="alert" className="text-red-700">{error}</p>}

      <button
        type="submit"
        disabled={guardando}
        className="rounded bg-green-800 px-3 py-2 text-white"
      >
        {guardando ? 'Guardando...' : 'Guardar cambios'}
      </button>

      <button
        type="button"
        disabled={guardando}
        onClick={() => setEditando(false)}
        className="ml-2 rounded bg-gray-200 px-3 py-2"
      >
        Cancelar
      </button>
    </form>
  )
}