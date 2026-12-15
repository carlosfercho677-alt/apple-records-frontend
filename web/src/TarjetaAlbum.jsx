import { Link } from 'react-router-dom'

export default function TarjetaAlbum({ album }) {
  return (
    <Link
      to={`/albums/${album.album_id ?? album.id}`}
      className="block rounded-lg bg-[#F6F6F6] p-4 transition hover:bg-gray-200"
    >
      <div className="flex aspect-square items-center justify-center">
        {album.portada_url ? (
          <img
            src={album.portada_url}
            alt={album.titulo}
            className="h-full w-full rounded-md object-contain"
            loading="lazy"
          />
        ) : (
          <span className="text-5xl text-green-800">♫</span>
        )}
      </div>

      <div className="mt-3">
        <h2 className="text-lg font-bold text-black">
          {album.titulo}
        </h2>

        <p className="text-sm text-gray-600">
          {album.artista}
        </p>

        <p className="mt-1 text-sm text-gray-500">
          {album.anio} {album.genero}
        </p>

        {album.precio != null && (
          <div className="mt-3">
            <p className="font-bold text-green-800">
              {Number(album.precio).toFixed(2).replace('.', ',')} €
            </p>

            <p className="text-sm text-gray-600">
              {album.stock === 0
                ? 'Agotado'
                : `Stock: ${album.stock}`}
            </p>
          </div>
        )}
      </div>
    </Link>
  )
}