import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { crearAlbum, actualizarAlbum } from './api.js'

const estiloCampo = 'mt-1 block w-full rounded border border-gray-400 p-2'

export default function CrearAlbum({ albumInicial = null }) {
  const navigate = useNavigate()
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState('')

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

    if (!album.titulo || !album.artista || !album.genero) {
      setError('Completa el título, el artista y el género.')
      return
    }

    setError('')
    setGuardando(true)

    try {
      if (albumInicial) {
  await actualizarAlbum(albumInicial.id, album)
  navigate(`/albums/${albumInicial.id}`)
} else {
  await crearAlbum(album)
  navigate('/')
}
    } catch (fallo) {
      setError(fallo.message)
      setGuardando(false)
    }
  }

  return (
    <main className="mx-auto max-w-lg p-6">
      <Link to="/" className="text-green-800 underline">← Volver al catálogo</Link>
      <h1 className="my-4 text-3xl font-bold">
  {albumInicial ? 'Editar álbum' : 'Añadir álbum'}
</h1>

      <form onSubmit={guardar} className="grid gap-4">
        <label>Título
  <input name="titulo" defaultValue={albumInicial?.titulo ?? ''} required className={estiloCampo} />
</label>

<label>Artista
  <input name="artista" defaultValue={albumInicial?.artista ?? ''} required className={estiloCampo} />
</label>

<label>Año
  <input name="anio" type="number" step="1" defaultValue={albumInicial?.anio ?? ''} required className={estiloCampo} />
</label>

<label>Género
  <input name="genero" defaultValue={albumInicial?.genero ?? ''} required className={estiloCampo} />
</label>

<label>URL de la portada (opcional)
  <input name="portada_url" type="url" defaultValue={albumInicial?.portada_url ?? ''} className={estiloCampo} />
</label>
 

{error && <p role="alert" className="text-red-700">{error}</p>}

        <button disabled={guardando} className="rounded bg-green-800 p-2 text-white disabled:opacity-60">
          {guardando ? 'Guardando…' : 'Guardar álbum'}
        </button>
      </form>
    </main>
  )
}