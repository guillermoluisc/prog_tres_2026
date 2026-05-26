import { useState, useEffect } from 'react'
import { getAnimes } from '../services/animeService'

// NOTA: este hook ya no se usa en la app — su lógica se movió a AnimesContext.
// Lo dejamos aquí para comparar: antes cada componente que quisiera animes
// tenía que llamar a este hook (y hacer su propio fetch). Ahora basta con
// leer el contexto con useAnimesContext() y la data se comparte entre todos.
function useAnimes() {
  const [animes, setAnimes] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getAnimes()
      .then((data) => setAnimes(data))
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false))
  }, [])

  return { animes, cargando, error }
}

export default useAnimes