import Saludo from './components/Saludo'
import Tarjeta from './components/Tarjeta'
import Boton from './components/Boton'
import PerfilConFoto from './components/PerfilConFoto'
import Prueba from './components/Prueba'
import './App.css'

function App() {
  return (
    <div className="app">
      <Saludo nombre="Ana" />
      <Saludo nombre="Juan" />

      <Tarjeta
        titulo="React"
        descripcion="Una biblioteca de JavaScript para construir interfaces de usuario."
      />
      <Tarjeta
        titulo="Vite"
        descripcion="Una herramienta de desarrollo rápida para proyectos modernos."
      />

      <Boton texto="Hacer algo" />
      <Boton texto="Cancelar" />
      <PerfilConFoto nombre="Juan" profesion="Ingeniera de software" descripcion="Amante de la tecnología y el desarrollo web." />
      <Prueba titulo="Esto es una prueba" />
    </div>
  )
}

export default App
