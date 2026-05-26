const BASE_URL = 'http://localhost:3001/api'

// GET — obtener todos los items
export async function getItems() {
  const response = await fetch(`${BASE_URL}/items`)
  if (!response.ok) throw new Error(`Error ${response.status}: al obtener items`)
  return response.json()
}

// GET — obtener un item por ID
export async function getItemById(id) {
  const response = await fetch(`${BASE_URL}/items/${id}`)
  if (!response.ok) throw new Error(`Error ${response.status}: item no encontrado`)
  return response.json()
}

// POST — crear un nuevo item
export async function createItem({ nombre, descripcion }) {
  const response = await fetch(`${BASE_URL}/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nombre, descripcion }),
  })
  if (!response.ok) throw new Error(`Error ${response.status}: al crear item`)
  return response.json()
}

// PUT — reemplazar un item existente
export async function updateItem(id, { nombre, descripcion }) {
  const response = await fetch(`${BASE_URL}/items/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nombre, descripcion }),
  })
  if (!response.ok) throw new Error(`Error ${response.status}: al actualizar item`)
  return response.json()
}

// DELETE — eliminar un item
export async function deleteItem(id) {
  const response = await fetch(`${BASE_URL}/items/${id}`, {
    method: 'DELETE',
  })
  if (!response.ok) throw new Error(`Error ${response.status}: al eliminar item`)
  return response.json()
}
