import { StrictMode } from 'react'
// Esta función es la que "conecta" React con el HTML real. Es el puente entre tu código JSX y el navegador.
import { createRoot } from 'react-dom/client'
// import { BrowserRouter } from 'react-router-dom'
import { BrowserRouter } from 'react-router-dom'
import '../src/assets/styles/index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  // todo lo que ocurrirá será dentro de este div root
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)
