import { useNavigate } from 'react-router-dom'
import { recortarTexto } from '../utils/formatters'

// Componente de PRESENTACIÓN: solo muestra datos, no llama a ninguna API
function AnimeCard({ anime }) {
  const navigate = useNavigate()

  return (
    <div className="anime-card" onClick={() => navigate(`/anime/${anime.mal_id}`)}>
      <img src={anime.images.jpg.image_url} alt={anime.title} />
      <div className="anime-card-info">
        <h3>{anime.title}</h3>
        <p>{recortarTexto(anime.synopsis)}</p>
        <span className="anime-score">⭐ {anime.score ?? 'N/A'}</span>
      </div>
    </div>
  )
}

export default AnimeCard
