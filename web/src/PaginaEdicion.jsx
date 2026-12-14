import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  actualizarEdicion, crearEdicion, obtenerAlbum, obtenerEdicionesAlbum, obtenerFormatos,
} from './api.js'
import './ediciones.css'

export default function PaginaEdicion() {
  const { id, edicionId } = useParams()
  return <FormularioEdicion key={id + ':' + edicionId} albumId={id} edicionId={edicionId} />
}

function FormularioEdicion({ albumId, edicionId }) {
  const editando = edicionId !== undefined
  const destino = `/albums/${albumId}`
  const navigate = useNavigate()
  const [datos, setDatos] = useState(null)
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)

  useEffect(() => {
    let activo = true
    window.scrollTo(0, 0)

    async function cargar() {
      const [album, lista] = await Promise.all([
        obtenerAlbum(albumId),
        editando ? obtenerEdicionesAlbum(albumId) : obtenerFormatos(),
      ])
      if (!activo) return

      if (editando) {
        const edicion = lista.find((item) => String(item.id) === edicionId)
        if (!edicion) throw new Error('No se encontró esa edición en este álbum.')
        setDatos({ album, edicion })
      } else {
        setDatos({ album, formatos: lista })
      }
    }

    cargar().catch((e) => {
      if (activo) setError(e.message)
    })
    return () => { activo = false }
  }, [albumId, edicionId, editando])

  async function guardar(evento) {
    evento.preventDefault()
    if (guardando) return
    const campos = new FormData(evento.currentTarget)
    const valores = {
      precio: Number(campos.get('precio')),
      stock: Number(campos.get('stock')),
    }

    setGuardando(true)
    setError('')
    try {
      if (editando) {
        await actualizarEdicion(datos.edicion.id, valores)
      } else {
        await crearEdicion({
          album_id: datos.album.id,
          formato_id: Number(campos.get('formato_id')),
          ...valores,
        })
      }
      navigate(destino, { replace: true })
    } catch (e) {
      setError(e.message)
      setGuardando(false)
    }
  }

  const accion = editando ? 'Editar edición' : 'Añadir edición'

  return (
    <main className="pagina-edicion">
      <h1 className="font-bold">{accion}{datos && ` de ${datos.album.titulo}`}</h1>
      {!datos && !error && <p role="status">Cargando datos…</p>}
      {!datos && error && (
        <>
          <p role="alert" className="mb-4 text-red-800">{error}</p>
          <Link to={destino} replace className="text-green-800 underline">Volver al álbum</Link>
        </>
      )}

      {datos && (
        <form onSubmit={guardar}>
          <label>
            Formato
            {editando ? (
              <input value={datos.edicion.formato} readOnly />
            ) : (
              <select name="formato_id" defaultValue="" required>
                <option value="" disabled>Selecciona un formato</option>
                {datos.formatos.map((formato) => (
                  <option key={formato.id} value={formato.id}>{formato.nombre}</option>
                ))}
              </select>
            )}
          </label>
          <label>
            Precio (€)
            <input name="precio" type="number" min="0" step="0.01"
              defaultValue={datos.edicion?.precio ?? ''} required />
          </label>
          <label>
            Stock
            <input name="stock" type="number" min="0" step="1"
              defaultValue={datos.edicion?.stock ?? ''} required />
          </label>

          {error && <p role="alert" className="text-red-800">{error}</p>}
          <div className="acciones-edicion">
            <button type="submit" disabled={guardando}
              className="bg-[#166534] text-white hover:bg-green-900 disabled:opacity-60">
              {guardando ? 'Guardando…' : editando ? 'Guardar cambios' : 'Añadir edición'}
            </button>
            <button type="button" disabled={guardando}
              onClick={() => navigate(destino, { replace: true })}
              className="bg-gray-200 text-black hover:bg-gray-300 disabled:opacity-60">
              Cancelar
            </button>
          </div>
        </form>
      )}
    </main>
  )
}
