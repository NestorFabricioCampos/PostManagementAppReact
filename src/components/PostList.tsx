import PostCard from './PostCard'
import './PostList.css'

interface Post {
  id: number
  userId: number
  title: string
  body: string
}

interface PostListProps {
  posts: Post[]
  onEdit: (id: number) => void
  onDelete: (id: number) => void
  loading: boolean
}

function PostList({ posts, onEdit, onDelete, loading }: PostListProps) {
  if (loading && posts.length === 0) {
    return (
      <div className="loading-state">
        <div className="spinner"></div>
        <p>Cargando posts...</p>
      </div>
    )
  }

  if (posts.length === 0) {
    return (
      <div className="empty-state">
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2" />
          <path d="M16 24h16M24 16v16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <h3>No hay posts disponibles</h3>
        <p>Crea un nuevo post para comenzar</p>
      </div>
    )
  }

  return (
    <div className="post-list">
      <div className="list-header">
        <h2>Posts ({posts.length})</h2>
      </div>
      <div className="posts-grid">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onEdit={() => onEdit(post.id)}
            onDelete={() => onDelete(post.id)}
            loading={loading}
          />
        ))}
      </div>
    </div>
  )
}

export default PostList
