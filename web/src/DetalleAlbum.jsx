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
  const [mostrarFormulario, setMostrarFormulario] = useState(false)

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
          <section className="mt-8 grid items-center gap-8 md:grid-cols-[240px_1fr]">

            {ficha.album.portada_url ? (
              <img
                src={ficha.album.portada_url}
                alt={`Portada de ${ficha.album.titulo}`}
                className="w-full max-w-[240px] rounded-sm object-contain"
              />
            ) : (
              <div className="flex aspect-square max-w-[240px] items-center justify-center rounded-lg bg-green-50 text-5xl text-green-800">
                ♫
              </div>
            )}

            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {ficha.album.titulo}
              </h1>

              <p className="mt-2 text-xl">
                {ficha.album.artista}
              </p>

              <p className="mt-2 text-gray-500">
                {ficha.album.anio} · {ficha.album.genero}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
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

          <section className="mt-12">

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-bold text-gray-900">
                Ediciones disponibles
              </h2>

              <button
                type="button"
                aria-expanded={mostrarFormulario}
                onClick={() => setMostrarFormulario(!mostrarFormulario)}
                className="rounded-lg bg-green-800 px-4 py-2 text-white hover:bg-green-900"
              >
                {mostrarFormulario ? 'Cancelar' : '+ Añadir edición'}
              </button>
            </div>

            <div className="overflow-x-auto rounded-lg">
              <table className="w-full min-w-[600px] text-left">

                <thead className="bg-gray-200 text-sm">
                  <tr>
                    <th className="w-1/4 p-3">Formato</th>
                    <th className="w-1/4 p-3">Precio</th>
                    <th className="w-1/4 p-3">Stock</th>
                    <th className="w-1/4 p-3">Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {ficha.ediciones.map((edicion) => (
                    <tr key={edicion.id} className="border-b border-gray-100">

                      <td className="p-3">{edicion.formato}</td>

                      <td className="p-3">
                        {euros.format(edicion.precio)}
                      </td>

                      <td className="p-3">
                        {edicion.stock === 0 ? (
                          <span className="font-bold text-red-700">
                            Agotado
                          </span>
                        ) : edicion.stock}
                      </td>

                      <td className="p-3">
                        <div className="flex flex-wrap items-start gap-4">

                          <EditarEdicion
                            edicion={edicion}
                            onActualizada={refrescarEdiciones}
                          />

                          <EliminarEdicion
                            edicion={edicion}
                            onEliminada={refrescarEdiciones}
                          />

                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>
            </div>

            {ficha.ediciones.length === 0 && (
              <p className="mt-4 text-gray-600">
                Este álbum todavía no tiene ediciones.
              </p>
            )}

            {mostrarFormulario && (
              <CrearEdicion
                albumId={ficha.album.id}
                onCreada={async () => {
                  await refrescarEdiciones()
                  setMostrarFormulario(false)
                }}
              />
            )}

          </section>
        </>
      )}
    </main>
  )
}