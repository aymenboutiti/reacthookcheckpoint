import { useMemo, useState } from 'react'
import './App.css'
import { Filter } from './components/Filter.jsx'
import { AddMovieForm } from './components/AddMovieForm.jsx'
import { MovieList } from './components/MovieList.jsx'

function App() {
  const [movies, setMovies] = useState([
    {
      title: 'Inception',
      description:
        "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.",
      posterURL:
        'https://m.media-amazon.com/images/I/51zUbui+gbL._AC_.jpg',
      rating: 5,
    },
    {
      title: 'Breaking Bad',
      description:
        'A high school chemistry teacher turns to a life of crime with a former student.',
      posterURL:
        'https://m.media-amazon.com/images/I/71sZJq6P3jL._AC_SL1024_.jpg',
      rating: 5,
    },
    {
      title: 'Interstellar',
      description:
        'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
      posterURL:
        'https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_SL1500_.jpg',
      rating: 4,
    },
  ])

  const [titleQuery, setTitleQuery] = useState('')
  const [minRating, setMinRating] = useState(0)

  const filteredMovies = useMemo(() => {
    const normalizedQuery = titleQuery.trim().toLowerCase()
    return movies.filter((movie) => {
      const matchesTitle = normalizedQuery
        ? movie.title.toLowerCase().includes(normalizedQuery)
        : true
      const matchesRating = movie.rating >= minRating
      return matchesTitle && matchesRating
    })
  }, [movies, titleQuery, minRating])

  function handleAddMovie(newMovie) {
    const safeRating = Number(newMovie.rating)
    const movieToAdd = {
      title: newMovie.title.trim(),
      description: newMovie.description.trim(),
      posterURL: newMovie.posterURL.trim(),
      rating: Number.isFinite(safeRating) ? Math.max(0, Math.min(5, safeRating)) : 0,
    }
    setMovies((prev) => [movieToAdd, ...prev])
  }

  return (
    <div className="app-container">
      <h1>My Movies</h1>
      <Filter
        titleQuery={titleQuery}
        minRating={minRating}
        onTitleChange={setTitleQuery}
        onMinRatingChange={setMinRating}
      />
      <AddMovieForm onAddMovie={handleAddMovie} />
      <MovieList movies={filteredMovies} />
    </div>
  )
}

export default App
