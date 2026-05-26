import { createContext, useContext, useState, useEffect } from 'react'
import { getAnimes } from '../services/animeService'

// SIN useContext: los datos (animes, cargando, error) vivirían en un componente padre
// y habría que bajarlos como props a cada hijo que los necesite — eso se llama "prop drilling".
// Si el árbol es profundo, cada capa intermedia recibe y reenvía props que ni usa.
//
// CON useContext: los datos viven aquí, en el contexto. Cualquier componente
// puede leerlos directamente sin importar qué tan profundo esté en el árbol.

const AnimesContext = createContext(null)

export function AnimesProvider({ children }) {
  const [animes, setAnimes] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getAnimes()
      .then((data) => setAnimes(data))
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false))
  }, [])

  return (
    <AnimesContext.Provider value={{ animes, cargando, error }}>
      {children}
    </AnimesContext.Provider>
  )
}

// Hook personalizado para consumir el contexto.
// Ventaja: los componentes importan useAnimesContext, no AnimesContext directamente.
export function useAnimesContext() {
  return useContext(AnimesContext)
}
