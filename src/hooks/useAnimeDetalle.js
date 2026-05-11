import { useState, useEffect } from 'react'
import { getAnimeById } from '../services/animeService'

function useAnimeDetalle(id) {
  const [anime, setAnime] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getAnimeById(id)
      .then((data) => setAnime(data))
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false))
  }, [id])

  return { anime, cargando, error }
}

export default useAnimeDetalle
