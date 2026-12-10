import { useEffect, useState } from 'react'
import { getPosts } from '../services/api.js'
export function usePosts(limit = 3) {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    getPosts(limit).then((data) => { if (active) setPosts(data) })
      .catch(() => { if (active) setError('Não foi possível carregar os dados da API.') })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [limit])
  return { posts, loading, error }
}