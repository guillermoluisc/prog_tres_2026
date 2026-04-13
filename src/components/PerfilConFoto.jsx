import '../styles/PerfilConFoto.css'

function PerfilConFoto({ nombre, profesion, descripcion }) {
  return (
    <div className="perfil-wrapper">
      <div className="perfil-card">
        <img
          src="https://i.pravatar.cc/150?img=13"
          alt={nombre}
          className="perfil-foto"
        />
        <h2 className="perfil-nombre">{nombre}</h2>
        <p className="perfil-profesion">{profesion}</p>
        <p className="perfil-descripcion">{descripcion}</p>
      </div>
    </div>
  )
}

export default PerfilConFoto