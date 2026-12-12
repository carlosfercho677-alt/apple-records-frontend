import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { crearAlbum, actualizarAlbum } from './api.js'

const estiloCampo =
  'mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-100'

export default function CrearAlbum({ albumInicial = null }) {
  const navigate = useNavigate()
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState('')

  const editando = albumInicial !== null
  const destino = editando ? `/albums/${albumInicial.id}` : '/'

  async function guardar(evento) {
    evento.preventDefault()

    const datos = new FormData(evento.currentTarget)

    const album = {
      titulo: datos.get('titulo').trim(),
      artista: datos.get('artista').trim(),
      anio: Number(datos.get('anio')),
      genero: datos.get('genero').trim(),
      portada_url: datos.get('portada_url').trim() || null,
    }

    setGuardando(true)
    setError('')

    try {
      if (editando) {
        await actualizarAlbum(albumInicial.id, album)
      } else {
        await crearAlbum(album)
      }

      navigate(destino)
    } catch (e) {
      setError(e.message)
    } finally {
      setGuardando(false)
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-6 py-10">

      <Link to={destino} className="font-medium text-green-800 hover:underline">
        ← Volver
      </Link>

      <section className="mt-6 rounded-xl border border-gray-200 bg-white p-8 shadow-sm">

        <h1 className="text-3xl font-bold text-green-900">
          {editando ? 'Editar álbum' : 'Nuevo álbum'}
        </h1>

        <p className="mt-2 text-gray-600">
          Completa la información del álbum.
        </p>

        <form onSubmit={guardar} className="mt-6 space-y-5">

          <label className="block font-medium">
            Título
            <input name="titulo" defaultValue={albumInicial?.titulo ?? ''} required className={estiloCampo} />
          </label>

          <label className="block font-medium">
            Artista
            <input name="artista" defaultValue={albumInicial?.artista ?? ''} required className={estiloCampo} />
          </label>

          <label className="block font-medium">
            Año
            <input name="anio" type="number" defaultValue={albumInicial?.anio ?? ''} required className={estiloCampo} />
          </label>

          <label className="block font-medium">
            Género
            <input name="genero" defaultValue={albumInicial?.genero ?? ''} required className={estiloCampo} />
          </label>

          <label className="block font-medium">
            URL de la portada (opcional)
            <input name="portada_url" type="url" defaultValue={albumInicial?.portada_url ?? ''} className={estiloCampo} />
          </label>

          {error && <p role="alert" className="text-red-700">{error}</p>}

          <div className="flex flex-wrap gap-3 pt-3">
            <button
              type="submit"
              disabled={guardando}
              className="rounded-lg bg-green-800 px-5 py-3 font-medium text-white hover:bg-green-900 disabled:opacity-60"
            >
              {guardando ? 'Guardando...' : editando ? 'Guardar cambios' : 'Crear álbum'}
            </button>

            <Link to={destino} className="rounded-lg bg-gray-100 px-5 py-3 font-medium hover:bg-gray-200">
              Cancelar
            </Link>
          </div>

        </form>
      </section>
    </main>
  )
}