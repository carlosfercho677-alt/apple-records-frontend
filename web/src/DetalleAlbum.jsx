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

    Promise.all([
      obtenerAlbum(id),
      obtenerEdicionesAlbum(id),
    ])
      .then(([album, ediciones]) => {
        if (activo) setFicha({ id, album, ediciones })
      })
      .catch(() => {
        if (activo) {
          setFicha({ id, error: 'No se pudo cargar el álbum.' })
        }
      })

    return () => {
      activo = false
    }
  }, [id])

  async function refrescarEdiciones() {
    const ediciones = await obtenerEdicionesAlbum(id)

    setFicha((anterior) =>
      anterior?.id === id ? { ...anterior, ediciones } : anterior
    )
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">

      <Link to="/" className="font-medium text-green-800 hover:underline">
        ← Volver al catálogo
      </Link>

      {(!ficha || ficha.id !== id) ? (
        <p className="mt-6">Cargando álbum...</p>
      ) : ficha.error ? (
        <p className="mt-6 text-red-700">{ficha.error}</p>
      ) : (
        <>
          <section className="mt-6 grid gap-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:grid-cols-2">

            {ficha.album.portada_url ? (
              <img
                src={ficha.album.portada_url}
                alt={`Portada de ${ficha.album.titulo}`}
                className="aspect-square w-full rounded-xl object-cover"
              />
            ) : (
              <div className="flex aspect-square items-center justify-center rounded-xl bg-green-50 text-7xl text-green-800">
                ♫
              </div>
            )}

            <div className="flex flex-col justify-center">
              <h1 className="text-4xl font-bold text-green-900">
                {ficha.album.titulo}
              </h1>

              <p className="mt-3 text-xl text-gray-700">
                {ficha.album.artista}
              </p>

              <p className="mt-2 text-gray-500">
                {ficha.album.anio} · {ficha.album.genero}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to={`/albums/${id}/editar`}
                  className="rounded-lg bg-green-800 px-4 py-2 text-white"
                >
                  Editar álbum
                </Link>

                <BotonEliminarAlbum album={ficha.album} />
              </div>
            </div>

          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-bold text-green-900">
              Ediciones disponibles
            </h2>

            {ficha.ediciones.length === 0 && (
              <p className="mt-4 text-gray-600">
                Este álbum todavía no tiene ediciones.
              </p>
            )}

            <ul className="mt-4 grid gap-4 md:grid-cols-2">
              {ficha.ediciones.map((edicion) => (
                <li
                  key={edicion.id}
                  className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                >
                  <h3 className="text-xl font-bold">
                    {edicion.formato}
                  </h3>

                  <p className="mt-2 text-2xl font-bold text-green-800">
                    {euros.format(edicion.precio)}
                  </p>

                  <p className={edicion.stock === 0 ? 'text-red-700' : 'text-gray-600'}>
                    {edicion.stock === 0
                      ? 'Agotada'
                      : `Stock disponible: ${edicion.stock}`}
                  </p>

                  <EditarEdicion
                    edicion={edicion}
                    onActualizada={refrescarEdiciones}
                  />

                  <EliminarEdicion
                    edicion={edicion}
                    onEliminada={refrescarEdiciones}
                  />
                </li>
              ))}
            </ul>

            <CrearEdicion
              albumId={ficha.album.id}
              onCreada={refrescarEdiciones}
            />
          </section>
        </>
      )}
    </main>
  )
}