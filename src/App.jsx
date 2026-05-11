import { Routes, Route } from 'react-router-dom'
import Inicio from './pages/Inicio'
import DetalleAnime from './pages/DetalleAnime'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      {/* :id es un parámetro dinámico — cambia según el anime */}
      <Route path="/anime/:id" element={<DetalleAnime />} />
    </Routes>
  )
}

export default App
