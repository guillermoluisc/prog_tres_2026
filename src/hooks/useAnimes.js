import { useState, useEffect } from 'react'
import { getAnimes } from '../services/animeService'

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

  // console.log(animes) // para ver la estructura de los datos
  return { animes, cargando, error }
}

export default useAnimes
