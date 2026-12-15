const API_URL = new URL(
  `${import.meta.env.BASE_URL}api/entrenamientos`,
  window.location.origin,
).href

export async function obtenerEntrenamientos({ signal } = {}) {
  let response

  try {
    response = await fetch(API_URL, { signal })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new Error(
      'No se pudo conectar con el servicio de entrenamientos.',
      { cause: error },
    )
  }

  if (!response.ok) {
    let mensaje = `No se pudieron cargar los entrenamientos (HTTP ${response.status}).`
    try {
      const cuerpo = await response.json()
      if (typeof cuerpo.mensaje === 'string') mensaje = cuerpo.mensaje
    } catch {
      // Conserva el mensaje con el estado HTTP si la respuesta no trae JSON.
    }
    throw new Error(mensaje)
  }

  let entrenamientos
  try {
    entrenamientos = await response.json()
  } catch {
    throw new Error('El servicio devolvió una respuesta que no es JSON válido.')
  }

  if (!Array.isArray(entrenamientos)) {
    throw new Error('La respuesta del servicio no contiene una lista válida.')
  }

  return entrenamientos
}
