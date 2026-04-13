// ============================================================
// EJERCICIO 1
// Crear un componente llamado "Perfil" que reciba como props:
// nombre, edad y profesion, y los muestre dentro de un <div>.
// ============================================================

// SOLUCIÓN:

function Perfil({ nombre, edad, profesion }) {
  return (
    <div className="perfil">
      <h2>{nombre}</h2>
      <p>Edad: {edad}</p>
      <p>Profesión: {profesion}</p>
    </div>
  )
}

export default Perfil

// Uso en App.jsx:
// <Perfil nombre="Laura" edad={28} profesion="Diseñadora" />


// ============================================================
// EJERCICIO 2
// Crear un componente llamado "Producto" que reciba nombre y
// precio, y los muestre en una tarjeta simple.
// El precio debe mostrarse con el símbolo $ delante.
// ============================================================

// SOLUCIÓN:

function Producto({ nombre, precio }) {
  return (
    <div className="producto">
      <h3>{nombre}</h3>
      <p>${precio}</p>
    </div>
  )
}

export default Producto

// Uso en App.jsx:
// <Producto nombre="Teclado mecánico" precio={12500} />


// ============================================================
// EJERCICIO 3
// Crear un componente llamado "Alerta" que reciba una prop
// "mensaje" y la muestre dentro de un <p> con el texto:
// "⚠️ Atención: [mensaje]"
// ============================================================

// SOLUCIÓN:

function Alerta({ mensaje }) {
  return (
    <p className="alerta">
      ⚠️ Atención: {mensaje}
    </p>
  )
}

export default Alerta

// Uso en App.jsx:
// <Alerta mensaje="El formulario tiene errores." />


// ============================================================
// EJERCICIO 4
// Crear un componente llamado "Lista" que reciba una prop
// "items" (un array de strings) y renderice cada elemento
// como un <li> dentro de un <ul>.
// ============================================================

// SOLUCIÓN:

function Lista({ items }) {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  )
}

export default Lista

// Uso en App.jsx:
// <Lista items={["Manzana", "Banana", "Naranja"]} />


// ============================================================
// EJERCICIO 5
// Crear un componente llamado "Usuario" que reciba nombre,
// avatar (URL de imagen) y bio, y los muestre juntos como
// una mini tarjeta de perfil.
// ============================================================

// SOLUCIÓN:

function Usuario({ nombre, avatar, bio }) {
  return (
    <div className="usuario">
      <img src={avatar} alt={nombre} width={60} height={60} />
      <h3>{nombre}</h3>
      <p>{bio}</p>
    </div>
  )
}

export default Usuario

// Uso en App.jsx:
// <Usuario
//   nombre="Carlos"
//   avatar="https://i.pravatar.cc/150?img=3"
//   bio="Desarrollador frontend apasionado por React."
// />
