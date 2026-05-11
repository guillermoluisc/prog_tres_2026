const BASE_URL = 'https://api.jikan.moe/v4'

export async function getAnimes() {
  const response = await fetch(`${BASE_URL}/top/anime?limit=12`)
  const data = await response.json()
  return data.data
}

export async function getAnimeById(id) {
  const response = await fetch(`${BASE_URL}/anime/${id}`)
  const data = await response.json()
  return data.data
}
