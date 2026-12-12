import { Link } from 'react-router-dom'

export default function TarjetaAlbum({ album }) {
  return (
    <Link
      to={`/albums/${album.album_id ?? album.id}`}
      className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      {album.portada_url ? (
        <img
          src={album.portada_url}
          alt={`Portada de ${album.titulo}`}
          className="aspect-square w-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="flex aspect-square items-center justify-center bg-green-50 text-5xl text-green-800">
          ♫
        </div>
      )}

      <div className="space-y-1 p-4">
        <h2 className="text-lg font-bold text-gray-900">
          {album.titulo}
        </h2>

        <p className="text-gray-600">{album.artista}</p>
        <p className="text-sm text-gray-500">{album.anio}</p>
        {album.precio != null && (
  <div className="mt-3">
    <p className="text-xl font-bold text-green-800">
      {Number(album.precio).toFixed(2).replace('.', ',')} €
    </p>

    <p className={`text-sm ${album.stock === 0 ? 'text-red-600' : 'text-gray-600'}`}>
      {album.stock === 0
        ? 'Agotado'
        : `Stock disponible: ${album.stock}`}
    </p>
  </div>
)}

        <span className="mt-4 block rounded-lg bg-green-800 px-4 py-2 text-center text-sm font-medium text-white">
          Ver detalles
        </span>
      </div>
    </Link>
  )
}