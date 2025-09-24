import { Link, useParams } from 'react-router-dom'

export function MovieDetail({ movies }) {
  const { id } = useParams()
  const movie = movies.find((m) => m.id === id)

  if (!movie) {
    return (
      <div>
        <p>Movie not found.</p>
        <Link to="/">Back to Home</Link>
      </div>
    )
  }

  return (
    <div className="movie-detail">
      <Link to="/" className="back-link">← Back to Home</Link>
      <h2>{movie.title}</h2>
      <div className="detail-layout">
        <div className="detail-poster">
          <img src={movie.posterURL} alt={`${movie.title} poster`} />
        </div>
        <div className="detail-info">
          <p className="detail-rating">Rating: {'⭐'.repeat(movie.rating)}{'☆'.repeat(5 - movie.rating)}</p>
          {movie.description && <p className="detail-description">{movie.description}</p>}
          {movie.trailerUrl && (
            <div className="detail-trailer">
              <iframe
                width="560"
                height="315"
                src={movie.trailerUrl}
                title={`${movie.title} trailer`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}


