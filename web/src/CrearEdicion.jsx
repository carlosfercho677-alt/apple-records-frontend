import { useEffect, useState } from 'react'
import { obtenerFormatos, crearEdicion } from './api.js'

export default function CrearEdicion({ albumId, onCreada }) {
  const [formatos, setFormatos] = useState([])
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)

  useEffect(() => {
    obtenerFormatos()
      .then(setFormatos)
      .catch(() => setError('No se pudieron cargar los formatos.'))
  }, [])

  async function guardar(evento) {
    evento.preventDefault()
    const formulario = evento.currentTarget
    const datos = new FormData(formulario)

    setError('')
    setGuardando(true)

    try {
      await crearEdicion({
        album_id: Number(albumId),
        formato_id: Number(datos.get('formato_id')),
        precio: Number(datos.get('precio')),
        stock: Number(datos.get('stock')),
      })

      formulario.reset()
      await onCreada()
    } catch (e) {
      setError(e.message)
    } finally {
      setGuardando(false)
    }
  }

  return (
    <form data-edicion="crear" onSubmit={guardar} className="mt-8 space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-bold">Añadir edición</h3>

      <select
  name="formato_id"
  aria-label="Formato"
  required
  className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-100"
>
        <option value="">Selecciona un formato</option>

        {formatos.map((formato) => (
          <option key={formato.id} value={formato.id}>
            {formato.nombre}
          </option>
        ))}
      </select>

      <label className="block">
        Precio (€)
        <input
          name="precio"
          type="number"
          min="0"
          step="0.01"
          required
          className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-100"
        />
      </label>

      <label className="block">
        Stock
        <input
          name="stock"
          type="number"
          min="0"
          step="1"
          required
          className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-100"
        />
      </label>

      {error && <p role="alert" className="text-red-700">{error}</p>}

      <button
        type="submit"
        disabled={guardando}
        className="rounded bg-green-800 px-4 py-2 text-white disabled:opacity-60"
      >
        {guardando ? 'Guardando...' : 'Añadir edición'}
      </button>
    </form>
  )
}