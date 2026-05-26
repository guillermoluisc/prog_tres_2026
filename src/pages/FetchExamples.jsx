import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  getItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
} from '../services/itemsService'

// Muestra el resultado JSON de cada petición en pantalla
function ResultBox({ resultado, error }) {
  if (!resultado && !error) return null
  return (
    <pre className={`resultado-box ${error ? 'resultado-error' : ''}`}>
      {error ? `Error: ${error}` : JSON.stringify(resultado, null, 2)}
    </pre>
  )
}

// Badge de color por método HTTP
function MetodoBadge({ metodo }) {
  return <span className={`metodo-badge metodo-${metodo.toLowerCase()}`}>{metodo}</span>
}

function FetchExamples() {
  const navigate = useNavigate()

  // ── GET todos ──────────────────────────────────────────────────────────────
  const [todosRes, setTodosRes] = useState(null)
  const [todosErr, setTodosErr] = useState(null)

  async function handleGetTodos() {
    setTodosRes(null); setTodosErr(null)
    try { setTodosRes(await getItems()) }
    catch (e) { setTodosErr(e.message) }
  }

  // ── GET por ID ─────────────────────────────────────────────────────────────
  const [getIdInput, setGetIdInput] = useState('')
  const [getIdRes, setGetIdRes] = useState(null)
  const [getIdErr, setGetIdErr] = useState(null)

  async function handleGetById() {
    setGetIdRes(null); setGetIdErr(null)
    try { setGetIdRes(await getItemById(getIdInput)) }
    catch (e) { setGetIdErr(e.message) }
  }

  // ── POST ───────────────────────────────────────────────────────────────────
  const [postNombre, setPostNombre] = useState('')
  const [postDesc, setPostDesc] = useState('')
  const [postRes, setPostRes] = useState(null)
  const [postErr, setPostErr] = useState(null)

  async function handlePost() {
    setPostRes(null); setPostErr(null)
    try { setPostRes(await createItem({ nombre: postNombre, descripcion: postDesc })) }
    catch (e) { setPostErr(e.message) }
  }

  // ── PUT ────────────────────────────────────────────────────────────────────
  const [putId, setPutId] = useState('')
  const [putNombre, setPutNombre] = useState('')
  const [putDesc, setPutDesc] = useState('')
  const [putRes, setPutRes] = useState(null)
  const [putErr, setPutErr] = useState(null)

  async function handlePut() {
    setPutRes(null); setPutErr(null)
    try { setPutRes(await updateItem(putId, { nombre: putNombre, descripcion: putDesc })) }
    catch (e) { setPutErr(e.message) }
  }

  // ── DELETE ─────────────────────────────────────────────────────────────────
  const [delId, setDelId] = useState('')
  const [delRes, setDelRes] = useState(null)
  const [delErr, setDelErr] = useState(null)

  async function handleDelete() {
    setDelRes(null); setDelErr(null)
    try { setDelRes(await deleteItem(delId)) }
    catch (e) { setDelErr(e.message) }
  }

  return (
    <div className="pagina">
      <button className="btn-volver" onClick={() => navigate('/')}>← Volver</button>
      <h1 className="titulo-pagina">Ejemplos de Fetch</h1>
      <p className="subtitulo-pagina">
        CRUD completo contra <code>http://localhost:3001/api</code> — levantá el mini proyecto con{' '}
        <code>docker compose up</code> antes de probar.
      </p>

      {/* ── GET todos ──────────────────────────────────────────────────────── */}
      <section className="fetch-seccion">
        <h2>
          <MetodoBadge metodo="GET" /> Obtener todos los items
        </h2>
        <pre className="codigo-snippet">{`const items = await getItems()
// GET http://localhost:3001/api/items`}</pre>
        <button className="btn-accion btn-get" onClick={handleGetTodos}>
          Ejecutar GET /items
        </button>
        <ResultBox resultado={todosRes} error={todosErr} />
      </section>

      {/* ── GET por ID ─────────────────────────────────────────────────────── */}
      <section className="fetch-seccion">
        <h2>
          <MetodoBadge metodo="GET" /> Obtener item por ID
        </h2>
        <pre className="codigo-snippet">{`const item = await getItemById(id)
// GET http://localhost:3001/api/items/:id`}</pre>
        <div className="fetch-fila">
          <input
            className="buscador fetch-input"
            type="number"
            placeholder="ID del item"
            value={getIdInput}
            onChange={(e) => setGetIdInput(e.target.value)}
          />
          <button className="btn-accion btn-get" onClick={handleGetById}>
            Ejecutar GET /items/{getIdInput || ':id'}
          </button>
        </div>
        <ResultBox resultado={getIdRes} error={getIdErr} />
      </section>

      {/* ── POST ───────────────────────────────────────────────────────────── */}
      <section className="fetch-seccion">
        <h2>
          <MetodoBadge metodo="POST" /> Crear un item
        </h2>
        <pre className="codigo-snippet">{`const nuevo = await createItem({ nombre, descripcion })
// POST http://localhost:3001/api/items
// body: { "nombre": "...", "descripcion": "..." }`}</pre>
        <div className="fetch-form">
          <input
            className="buscador"
            placeholder="nombre *"
            value={postNombre}
            onChange={(e) => setPostNombre(e.target.value)}
          />
          <input
            className="buscador"
            placeholder="descripcion"
            value={postDesc}
            onChange={(e) => setPostDesc(e.target.value)}
          />
          <button className="btn-accion btn-post" onClick={handlePost}>
            Ejecutar POST /items
          </button>
        </div>
        <ResultBox resultado={postRes} error={postErr} />
      </section>

      {/* ── PUT ────────────────────────────────────────────────────────────── */}
      <section className="fetch-seccion">
        <h2>
          <MetodoBadge metodo="PUT" /> Actualizar un item
        </h2>
        <pre className="codigo-snippet">{`const actualizado = await updateItem(id, { nombre, descripcion })
// PUT http://localhost:3001/api/items/:id
// body: { "nombre": "...", "descripcion": "..." }`}</pre>
        <div className="fetch-form">
          <input
            className="buscador"
            type="number"
            placeholder="ID a actualizar *"
            value={putId}
            onChange={(e) => setPutId(e.target.value)}
          />
          <input
            className="buscador"
            placeholder="nuevo nombre *"
            value={putNombre}
            onChange={(e) => setPutNombre(e.target.value)}
          />
          <input
            className="buscador"
            placeholder="nueva descripcion"
            value={putDesc}
            onChange={(e) => setPutDesc(e.target.value)}
          />
          <button className="btn-accion btn-put" onClick={handlePut}>
            Ejecutar PUT /items/{putId || ':id'}
          </button>
        </div>
        <ResultBox resultado={putRes} error={putErr} />
      </section>

      {/* ── DELETE ─────────────────────────────────────────────────────────── */}
      <section className="fetch-seccion">
        <h2>
          <MetodoBadge metodo="DELETE" /> Eliminar un item
        </h2>
        <pre className="codigo-snippet">{`const res = await deleteItem(id)
// DELETE http://localhost:3001/api/items/:id`}</pre>
        <div className="fetch-fila">
          <input
            className="buscador fetch-input"
            type="number"
            placeholder="ID a eliminar"
            value={delId}
            onChange={(e) => setDelId(e.target.value)}
          />
          <button className="btn-accion btn-delete" onClick={handleDelete}>
            Ejecutar DELETE /items/{delId || ':id'}
          </button>
        </div>
        <ResultBox resultado={delRes} error={delErr} />
      </section>
    </div>
  )
}

export default FetchExamples
