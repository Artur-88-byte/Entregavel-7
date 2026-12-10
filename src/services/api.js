const API_BASE_URL = 'https://jsonplaceholder.typicode.com'
export async function getPosts(limit = 5) {
  const response = await fetch(`${API_BASE_URL}/posts?_limit=${limit}`)
  if (!response.ok) throw new Error(`Erro na API: ${response.status}`)
  return response.json()
}