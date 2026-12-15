const API_URL = import.meta.env.VITE_API_URL

export async function obtenerAlbums() {
  const respuesta = await fetch(`${API_URL}/albums`)

  if (!respuesta.ok) {
    throw new Error('No se pudo cargar el catálogo de álbumes.')
  }

  return respuesta.json()
}
export async function obtenerAlbum(id) {
  const respuesta = await fetch(`${API_URL}/albums/${id}`)

  if (respuesta.status === 404) {
    throw new Error('Álbum no encontrado.')
  }

  if (!respuesta.ok) {
    throw new Error('No se pudieron cargar los datos del álbum.')
  }

  return respuesta.json()
}

export async function obtenerEdicionesAlbum(id) {
  const respuesta = await fetch(`${API_URL}/albums/${id}/ediciones`)

  if (!respuesta.ok) {
    throw new Error('No se pudieron cargar las ediciones del álbum.')
  }

  return respuesta.json()
}

export async function obtenerFormatos() {

  const respuesta = await fetch(`${API_URL}/formatos`)

  if (!respuesta.ok) {
    throw new Error('No se pudieron cargar los formatos.')
  }

  return respuesta.json()
}

export async function obtenerEdicionesFormato(id) {
  const respuesta = await fetch(`${API_URL}/formatos/${id}/ediciones`)

  if (!respuesta.ok) {
    throw new Error('No se pudieron cargar los álbumes de este formato.')
  }

  return respuesta.json()
}

export async function crearAlbum(album) {
  const respuesta = await fetch(`${API_URL}/albums`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(album),
  })

  if (respuesta.status === 422) {
    throw new Error('Revisa los datos del álbum antes de guardarlo.')
  }

  if (!respuesta.ok) {
    throw new Error('No se pudo guardar el álbum.')
  }

  return respuesta.json()
}

export async function actualizarAlbum(id, album) {
  const respuesta = await fetch(`${API_URL}/albums/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(album),
  })

  if (respuesta.status === 404) {
    throw new Error('Álbum no encontrado.')
  }

  if (respuesta.status === 422) {
    throw new Error('Revisa los datos del álbum antes de guardarlo.')
  }

  if (!respuesta.ok) {
    throw new Error('No se pudieron guardar los cambios.')
  }

  return respuesta.json()
}

export async function eliminarAlbum(id) {
  const respuesta = await fetch(`${API_URL}/albums/${id}`, {
    method: 'DELETE',
  })

  if (respuesta.status === 404) {
    throw new Error('Álbum no encontrado.')
  }

  if (!respuesta.ok) {
    throw new Error('No se pudo eliminar el álbum.')
  }
}
export async function crearEdicion(edicion) {
  const respuesta = await fetch(`${API_URL}/ediciones`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(edicion),
  })

  if (respuesta.status === 409) {
    throw new Error('Este álbum ya tiene ese formato.')
  }

  if (respuesta.status === 404) {
    throw new Error('El álbum o el formato no existe.')
  }

  if (respuesta.status === 422) {
    throw new Error('Revisa el formato, el precio y el stock de la edición.')
  }

  if (!respuesta.ok) {
    throw new Error('No se pudo crear la edición.')
  }

  return respuesta.json()
}

export async function actualizarEdicion(id, edicion) {
  const respuesta = await fetch(`${API_URL}/ediciones/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(edicion),
  })

  if (!respuesta.ok) {
    throw new Error('No se pudo actualizar la edición.')
  }

  return respuesta.json()
}

export async function eliminarEdicion(id) {
  const respuesta = await fetch(`${API_URL}/ediciones/${id}`, {
    method: 'DELETE',
  })

  if (!respuesta.ok) {
    throw new Error('No se pudo eliminar la edición.')
  }

  return respuesta.json()
}