import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { obtenerAlbum, obtenerEdicionesAlbum } from './api.js'
import BotonEliminarAlbum from './BotonEliminarAlbum.jsx'
import CrearEdicion from './CrearEdicion.jsx'
import EditarEdicion from './EditarEdicion.jsx'
import EliminarEdicion from './EliminarEdicion.jsx'
const euros = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
})

export default function DetalleAlbum() {
  const { id } = useParams()
  const [ficha, setFicha] = useState(null)

  useEffect(() => {
    let activo = true

    async function cargarFicha() {
      try {
        const [album, ediciones] = await Promise.all([
          obtenerAlbum(id),
          obtenerEdicionesAlbum(id),
        ])

        if (activo) setFicha({ id, album, ediciones })
      } catch (fallo) {
        if (activo) setFicha({ id, error: fallo.message })
      }
    }

    cargarFicha()
    return () => {
      activo = false
    }
  }, [id])

  return (
    <main className="mx-auto max-w-3xl p-6">
      <Link to="/" className="text-green-800 underline">
        ← Volver al catálogo
      </Link>

      {ficha?.id !== id && <p>Cargando álbum y ediciones…</p>}
      {ficha?.id === id && ficha.error && <p role="alert">{ficha.error}</p>}

      {ficha?.id === id && ficha.album && (
        <section className="mt-4">
          <h1 className="text-3xl font-bold">{ficha.album.titulo}</h1>
          <Link
  to={`/albums/${ficha.album.id}/editar`}
  className="my-2 inline-block rounded bg-green-800 px-4 py-2 text-white"
>
 Editar álbum
</Link>
<BotonEliminarAlbum album={ficha.album} />
          <p>{ficha.album.artista}</p>
          <p className="text-gray-600">
            {ficha.album.anio} · {ficha.album.genero}
          </p>

          <h2 className="mt-6 text-xl font-bold">Ediciones</h2>
          <CrearEdicion
  albumId={ficha.album.id}
  onCreada={async () => {
    const ediciones = await obtenerEdicionesAlbum(ficha.album.id)
    setFicha((anterior) => ({ ...anterior, ediciones }))
  }}
/>

          {ficha.ediciones.length === 0 && (
            <p>Este álbum todavía no tiene ediciones.</p>
          )}

         <ul className="mt-2 space-y-2">
  {ficha.ediciones.map((edicion) => (
    <li key={edicion.id} className="rounded-lg border border-gray-200 p-3">
      <strong>{edicion.formato}</strong> · {euros.format(edicion.precio)}

      <p>{edicion.stock === 0 ? 'Agotada' : `Stock: ${edicion.stock}`}</p>

      <EditarEdicion
        edicion={edicion}
        onActualizada={async () => {
          const ediciones = await obtenerEdicionesAlbum(ficha.album.id)
          setFicha((anterior) => ({ ...anterior, ediciones }))
        }}
      />

      <EliminarEdicion
        edicion={edicion}
        onEliminada={async () => {
          const ediciones = await obtenerEdicionesAlbum(ficha.album.id)
          setFicha((anterior) => ({ ...anterior, ediciones }))
        }}
      />
    </li>
  ))}
</ul>
  </section>
      )}
</main>
  )
}