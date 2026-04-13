import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

function Inicio() {
    const navigate = useNavigate();
  return (
    <div>
      <h1>Página de Inicio</h1>
      <Link to="/segunda">Ir a Segunda Página</Link>
            <button type="button" onClick={() => navigate('/segunda')}>
        Ir a Segunda Página
      </button>
    </div>
  )
}

export default Inicio