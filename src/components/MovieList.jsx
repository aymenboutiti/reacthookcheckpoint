import { MovieCard } from './MovieCard.jsx'

export function MovieList({ movies }) {
  if (!movies.length) {
    return <p className="empty">No movies match your filters.</p>
  }

  return (
    <div className="movie-list">
      {movies.map((movie, index) => (
        <MovieCard key={`${movie.title}-${index}`} movie={movie} />
      ))}
    </div>
  )
}


