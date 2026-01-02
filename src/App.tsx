import { useState, useEffect } from 'react'
import Header from './components/Header'
import PostForm from './components/PostForm'
import SearchBar from './components/SearchBar'
import PostList from './components/PostList'
import './App.css'

interface Post {
  id: number
  userId: number
  title: string
  body: string
}

function App() {
  const [posts, setPosts] = useState<Post[]>([])
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [editingId, setEditingId] = useState<number | null>(null)

  const API_URL = 'https://jsonplaceholder.typicode.com/posts'

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(API_URL)
      if (!response.ok) throw new Error('Error al obtener posts')
      const data = await response.json()
      setPosts(data.slice(0, 10))
      setFilteredPosts(data.slice(0, 10))
    } catch (err) {
      setError('No se pudieron cargar los posts')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddPost = async (title: string, body: string) => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, body, userId: 1 }),
      })
      if (!response.ok) throw new Error('Error al crear post')
      const newPost = await response.json()
      setPosts([newPost, ...posts])
      setFilteredPosts([newPost, ...filteredPosts])
    } catch (err) {
      setError('No se pudo crear el post')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdatePost = async (id: number, title: string, body: string) => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, title, body, userId: 1 }),
      })
      if (!response.ok) throw new Error('Error al actualizar post')

      setPosts(posts.map(p => p.id === id ? { ...p, title, body } : p))
      setFilteredPosts(filteredPosts.map(p => p.id === id ? { ...p, title, body } : p))
      setEditingId(null)
    } catch (err) {
      setError('No se pudo actualizar el post')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDeletePost = async (id: number) => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) throw new Error('Error al eliminar post')

      setPosts(posts.filter(p => p.id !== id))
      setFilteredPosts(filteredPosts.filter(p => p.id !== id))
    } catch (err) {
      setError('No se pudo eliminar el post')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (term: string) => {
    setSearchTerm(term)
    if (term.trim() === '') {
      setFilteredPosts(posts)
    } else {
      const filtered = posts.filter(
        post =>
          post.title.toLowerCase().includes(term.toLowerCase()) ||
          post.body.toLowerCase().includes(term.toLowerCase())
      )
      setFilteredPosts(filtered)
    }
  }

  return (
    <div className="app">
      <Header />
      <main className="app-main">
        <div className="container">
          <PostForm
            onSubmit={editingId ?
              (title, body) => handleUpdatePost(editingId, title, body) :
              handleAddPost
            }
            isEditing={editingId !== null}
            onCancel={() => setEditingId(null)}
            loading={loading}
          />

          <SearchBar value={searchTerm} onChange={handleSearch} />

          {error && <div className="error-message">{error}</div>}

          <PostList
            posts={filteredPosts}
            onEdit={(id) => setEditingId(id)}
            onDelete={handleDeletePost}
            loading={loading}
          />
        </div>
      </main>
    </div>
  )
}

export default App
