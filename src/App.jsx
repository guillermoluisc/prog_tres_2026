import { Routes, Route } from 'react-router-dom'
import Inicio from './pages/Inicio'
import SegundaPagina from './pages/SegundaPagina'

function App() {
  return (
    <Routes>
      {/* inicio es un componente / otra página */}
      <Route path="/" element={<Inicio />} />
      <Route path="/segunda" element={<SegundaPagina />} />
      {/* Aquí agregamos las rutas de nuestro proyecto */}
    </Routes>
  )
}

export default App