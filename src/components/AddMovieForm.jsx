import { useId, useState } from 'react'

const initialForm = {
  title: '',
  description: '',
  posterURL: '',
  rating: 0,
  trailerUrl: '',
}

export function AddMovieForm({ onAddMovie }) {
  const [form, setForm] = useState(initialForm)
  const titleId = useId()
  const descId = useId()
  const posterId = useId()
  const ratingId = useId()
  const trailerId = useId()

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: name === 'rating' ? Number(value) : value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!form.title.trim() || !form.posterURL.trim()) return
    onAddMovie(form)
    setForm(initialForm)
  }

  return (
    <form className="add-movie-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label htmlFor={titleId}>Title</label>
        <input
          id={titleId}
          name="title"
          type="text"
          value={form.title}
          onChange={handleChange}
          placeholder="Movie or show title"
          required
        />
      </div>
      <div className="form-row">
        <label htmlFor={descId}>Description</label>
        <textarea
          id={descId}
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Short description"
          rows={3}
        />
      </div>
      <div className="form-row">
        <label htmlFor={posterId}>Poster URL</label>
        <input
          id={posterId}
          name="posterURL"
          type="url"
          value={form.posterURL}
          onChange={handleChange}
          placeholder="https://..."
          required
        />
      </div>
      <div className="form-row">
        <label htmlFor={ratingId}>Rating (0-5)</label>
        <input
          id={ratingId}
          name="rating"
          type="number"
          min={0}
          max={5}
          step={1}
          value={form.rating}
          onChange={handleChange}
        />
      </div>
      <div className="form-row">
        <label htmlFor={trailerId}>Trailer Embed URL (YouTube)</label>
        <input
          id={trailerId}
          name="trailerUrl"
          type="url"
          value={form.trailerUrl}
          onChange={handleChange}
          placeholder="https://www.youtube.com/embed/VIDEO_ID"
        />
      </div>
      <div className="form-actions">
        <button type="submit">Add Movie</button>
      </div>
    </form>
  )
}


