import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

function Inicio() {
    const navigate = useNavigate();
  return (
    <div>
      <h1>Página de Inicio</h1>
      {/* solo para ir a otra página */}
      <Link to="/segunda">Ir a Segunda Página</Link>
      {/* si hay que hacer algo antes de ir a la otra página, se puede usar el useNavigate */}
            <button type="button" onClick={() => navigate('/segunda')}>
        Ir a Segunda Página
      </button>
    </div>
  )
}

export default Inicio