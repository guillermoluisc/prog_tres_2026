import useAnimes from '../hooks/useAnimes'
import AnimeCard from '../components/AnimeCard'

// Página CONTENEDORA: usa el hook, maneja loading/error, pasa datos al componente
function Inicio() {
  const { animes, cargando, error } = useAnimes()

  if (cargando) return <p className="mensaje">Cargando animes...</p>
  if (error) return <p className="mensaje error">Error: {error}</p>

  return (
    <div className="pagina">
      <h1 className="titulo-pagina">Top Animes</h1>
      <div className="anime-grid">
        {animes.map((anime) => (
          <AnimeCard key={anime.mal_id} anime={anime} />
        ))}
      </div>
    </div>
  )
}

export default Inicio
