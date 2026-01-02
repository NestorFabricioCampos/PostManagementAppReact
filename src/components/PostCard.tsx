import './PostCard.css'

interface Post {
  id: number
  userId: number
  title: string
  body: string
}

interface PostCardProps {
  post: Post
  onEdit: () => void
  onDelete: () => void
  loading: boolean
}

function PostCard({ post, onEdit, onDelete, loading }: PostCardProps) {
  const handleDelete = () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este post?')) {
      onDelete()
    }
  }

  return (
    <div className="post-card">
      <div className="post-header">
        <div className="post-meta">
          <span className="post-id">#{post.id}</span>
          <span className="post-user">Usuario {post.userId}</span>
        </div>
      </div>

      <h3 className="post-title">{post.title}</h3>

      <p className="post-body">{post.body}</p>

      <div className="post-actions">
        <button
          className="btn-edit"
          onClick={onEdit}
          disabled={loading}
          title="Editar post"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M11.75 2.75l1.5 1.5m-7.5 7.5L3 13h2.25l6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M13.5 2.5l1.25-1.25a1.768 1.768 0 00-2.5-2.5L11 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Editar
        </button>
        <button
          className="btn-delete"
          onClick={handleDelete}
          disabled={loading}
          title="Eliminar post"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2 4h12M6.5 7v4m3-4v4M3.5 4l.5 9.5a1 1 0 001 1h6a1 1 0 001-1l.5-9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M6 4V3a1 1 0 011-1h2a1 1 0 011 1v1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Eliminar
        </button>
      </div>
    </div>
  )
}

export default PostCard
