import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useAnimesContext } from '../context/AnimesContext'
import AnimeCard from '../components/AnimeCard'

// Página CONTENEDORA: ahora lee los datos del contexto en lugar del hook useAnimes.
// SIN contexto: habría que recibir animes/cargando/error como props desde App,
// y App los habría tenido que recibir del componente de arriba, y así sucesivamente.
function Inicio() {
  const { animes, cargando, error } = useAnimesContext()
  const [busqueda, setBusqueda] = useState('')

  // SIN useMemo: este filtro se recalcula en cada re-render del componente,
  // aunque el motivo del re-useAnimesContext no tenga nada que ver con la búsqueda.
  // Con 12 animes no se nota, pero con miles sería costoso.
  //
  // CON useMemo: React guarda el resultado y solo lo vuelve a calcular
  // cuando cambia alguna de las dependencias: animes o busqueda.
  const animesFiltrados = useMemo(() => {
    return animes.filter((anime) =>
      anime.title.toLowerCase().includes(busqueda.toLowerCase())
    )
  }, [animes, busqueda])

  if (cargando) return <p className="mensaje">Cargando animes...</p>
  if (error) return <p className="mensaje error">Error: {error}</p>

  return (
    <div className="pagina">
      <div className="nav-links">
        <Link to="/fetch" className="nav-link">Ver ejemplos de Fetch →</Link>
      </div>
      <h1 className="titulo-pagina">Top Animes</h1>
      <input
        className="buscador"
        type="text"
        placeholder="Buscar anime..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />
      {animesFiltrados.length === 0 ? (
        <p className="mensaje">No hay resultados para "{busqueda}"</p>
      ) : (
        <div className="anime-grid">
          {animesFiltrados.map((anime) => (
            <AnimeCard key={anime.mal_id} anime={anime} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Inicio
