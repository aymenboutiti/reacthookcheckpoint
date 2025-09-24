import { Link } from 'react-router-dom'

export function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`} className="movie-card">
      <div className="poster">
        <img src={movie.posterURL} alt={`${movie.title} poster`} />
      </div>
      <div className="details">
        <h3 className="title">{movie.title}</h3>
        <div className="rating">{'⭐'.repeat(movie.rating)}{'☆'.repeat(5 - movie.rating)}</div>
        {movie.description && <p className="description">{movie.description}</p>}
      </div>
    </Link>
  )
}


