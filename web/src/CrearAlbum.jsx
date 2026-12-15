import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { crearAlbum, actualizarAlbum } from './api.js'

const estiloCampo =
  'w-full rounded-md border border-gray-300 bg-[#F6F6F6] px-4 py-3 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-100'

const estiloFila =
  'grid grid-cols-1 gap-2 sm:grid-cols-[200px_1fr] sm:items-center sm:gap-6'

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
    <main className="mx-auto max-w-7xl px-6 py-10">

      <h1 className="text-3xl font-bold text-black">
        {editando ? 'Editar álbum' : 'Nuevo álbum'}
      </h1>

      <form
        onSubmit={guardar}
        className="mt-10 max-w-5xl space-y-7 md:ml-8"
      >

        <label className={estiloFila}>
          <span className="font-semibold text-black">
            Título
          </span>

          <input
            name="titulo"
            defaultValue={albumInicial?.titulo ?? ''}
            required
            className={estiloCampo}
          />
        </label>

        <label className={estiloFila}>
          <span className="font-semibold text-black">
            Artista
          </span>

          <input
            name="artista"
            defaultValue={albumInicial?.artista ?? ''}
            required
            className={estiloCampo}
          />
        </label>

        <label className={estiloFila}>
          <span className="font-semibold text-black">
            Año
          </span>

          <input
            name="anio"
            type="number"
            defaultValue={albumInicial?.anio ?? ''}
            required
            className={estiloCampo}
          />
        </label>

        <label className={estiloFila}>
          <span className="font-semibold text-black">
            Género
          </span>

          <input
            name="genero"
            defaultValue={albumInicial?.genero ?? ''}
            required
            className={estiloCampo}
          />
        </label>

        <label className={estiloFila}>
          <span className="font-semibold text-black">
            URL de la portada
          </span>

          <input
            name="portada_url"
            type="url"
            defaultValue={albumInicial?.portada_url ?? ''}
            className={estiloCampo}
          />
        </label>

        {error && (
          <p role="alert" className="text-red-700 sm:ml-56">
            {error}
          </p>
        )}

        <div className="flex flex-wrap gap-4 pt-4 sm:ml-56">

          <button
            type="submit"
            disabled={guardando}
            className="w-44 rounded-md bg-[#166534] px-5 py-3 font-medium text-white hover:bg-green-900 disabled:opacity-60"
          >
            {guardando
              ? 'Guardando...'
              : editando
                ? 'Guardar cambios'
                : 'Crear álbum'}
          </button>

          <Link
            to={destino}
            className="w-44 rounded-md bg-gray-200 px-5 py-3 text-center font-medium text-black hover:bg-gray-300"
          >
            Cancelar
          </Link>

        </div>

      </form>
    </main>
  )
}