// Recorta un texto largo y agrega "..."
export function recortarTexto(texto, limite = 120) {
  if (!texto) return 'Sin descripción disponible.'
  if (texto.length <= limite) return texto
  return texto.slice(0, limite) + '...'
}

// Traduce el estado del anime al español
export function traducirEstado(estado) {
  const estados = {
    'Finished Airing': 'Finalizado',
    'Currently Airing': 'En emisión',
    'Not yet aired': 'Próximamente',
  }
  return estados[estado] || estado
}
