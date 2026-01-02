import { useState, useEffect } from 'react'
import './PostForm.css'

interface PostFormProps {
  onSubmit: (title: string, body: string) => void
  isEditing: boolean
  onCancel: () => void
  loading: boolean
}

function PostForm({ onSubmit, isEditing, onCancel, loading }: PostFormProps) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [errors, setErrors] = useState<{ title?: string; body?: string }>({})

  useEffect(() => {
    if (!isEditing) {
      setTitle('')
      setBody('')
      setErrors({})
    }
  }, [isEditing])

  const validate = () => {
    const newErrors: { title?: string; body?: string } = {}

    if (!title.trim()) {
      newErrors.title = 'El título es requerido'
    } else if (title.length < 3) {
      newErrors.title = 'El título debe tener al menos 3 caracteres'
    } else if (title.length > 100) {
      newErrors.title = 'El título no puede exceder 100 caracteres'
    }

    if (!body.trim()) {
      newErrors.body = 'El contenido es requerido'
    } else if (body.length < 10) {
      newErrors.body = 'El contenido debe tener al menos 10 caracteres'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validate()) {
      return
    }

    onSubmit(title.trim(), body.trim())
    setTitle('')
    setBody('')
    setErrors({})
  }

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <h2>{isEditing ? 'Editar Post' : 'Crear Nuevo Post'}</h2>
        <p>{isEditing ? 'Actualiza los detalles del post' : 'Agrega un nuevo post a la lista'}</p>
      </div>

      <div className="form-group">
        <label htmlFor="title">Título</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ingresa el título del post"
          disabled={loading}
          className={errors.title ? 'error' : ''}
        />
        {errors.title && <span className="error-text">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="body">Contenido</label>
        <textarea
          id="body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Ingresa el contenido del post"
          disabled={loading}
          rows={4}
          className={errors.body ? 'error' : ''}
        />
        {errors.body && <span className="error-text">{errors.body}</span>}
      </div>

      <div className="form-actions">
        <button
          type="submit"
          className="btn-primary"
          disabled={loading}
        >
          {loading ? 'Procesando...' : isEditing ? 'Actualizar Post' : 'Crear Post'}
        </button>
        {isEditing && (
          <button
            type="button"
            className="btn-secondary"
            onClick={onCancel}
            disabled={loading}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}

export default PostForm
