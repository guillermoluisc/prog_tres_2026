import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import useAnimeDetalle from '../hooks/useAnimeDetalle'
import { traducirEstado } from '../utils/formatters'

function DetalleAnime() {
  // useParams lee el :id de la URL
  const { id } = useParams()
  const navigate = useNavigate()
  const { anime, cargando, error } = useAnimeDetalle(id)

  if (cargando) return <p className="mensaje">Cargando...</p>
  if (error) return <p className="mensaje error">Error: {error}</p>

  return (
    <div className="pagina detalle">
      <button className="btn-volver" onClick={() => navigate('/')}>← Volver</button>
      <div className="detalle-contenido">
        <img src={anime.images.jpg.large_image_url} alt={anime.title} className="detalle-imagen" />
        <div className="detalle-info">
          <h1>{anime.title}</h1>
          <p className="detalle-estado">{traducirEstado(anime.status)}</p>
          <p><strong>Episodios:</strong> {anime.episodes ?? 'Desconocido'}</p>
          <p><strong>Puntuación:</strong> ⭐ {anime.score ?? 'N/A'}</p>
          <p className="detalle-sinopsis">{anime.synopsis}</p>
        </div>
      </div>
    </div>
  )
}

export default DetalleAnime
