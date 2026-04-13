import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Rodeo App en el ruteador. puede ser App o cualquier "página" */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)