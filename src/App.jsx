import { Routes, Route } from 'react-router-dom'
import Inicio from './pages/Inicio'
import DetalleAnime from './pages/DetalleAnime'
import FetchExamples from './pages/FetchExamples'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      {/* :id es un parámetro dinámico — cambia según el anime */}
      <Route path="/anime/:id" element={<DetalleAnime />} />
      <Route path="/fetch" element={<FetchExamples />} />
    </Routes>
  )
}

export default App
