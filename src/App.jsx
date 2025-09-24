import { useMemo, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import { Filter } from './components/Filter.jsx'
import { AddMovieForm } from './components/AddMovieForm.jsx'
import { MovieList } from './components/MovieList.jsx'
import { MovieDetail } from './pages/MovieDetail.jsx'

function App() {
  const [movies, setMovies] = useState([
    {
      id: 'inception',
      title: 'Inception',
      description:
        "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.",
      posterURL:
        'https://m.media-amazon.com/images/I/51zUbui+gbL._AC_.jpg',
      rating: 5,
      trailerUrl: 'https://www.youtube.com/embed/YoHD9XEInc0',
    },
    {
      id: 'breaking-bad',
      title: 'Breaking Bad',
      description:
        'A high school chemistry teacher turns to a life of crime with a former student.',
      posterURL:
        'https://m.media-amazon.com/images/I/71sZJq6P3jL._AC_SL1024_.jpg',
      rating: 5,
      trailerUrl: 'https://www.youtube.com/embed/HhesaQXLuRY',
    },
    {
      id: 'interstellar',
      title: 'Interstellar',
      description:
        'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
      posterURL:
        'https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_SL1500_.jpg',
      rating: 4,
      trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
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
      id: newMovie.title.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: newMovie.title.trim(),
      description: newMovie.description.trim(),
      posterURL: newMovie.posterURL.trim(),
      rating: Number.isFinite(safeRating) ? Math.max(0, Math.min(5, safeRating)) : 0,
      trailerUrl: newMovie.trailerUrl?.trim() || '',
    }
    setMovies((prev) => [movieToAdd, ...prev])
  }

  return (
    <div className="app-container">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <h1>My Movies</h1>
              <Filter
                titleQuery={titleQuery}
                minRating={minRating}
                onTitleChange={setTitleQuery}
                onMinRatingChange={setMinRating}
              />
              <AddMovieForm onAddMovie={handleAddMovie} />
              <MovieList movies={filteredMovies} />
            </>
          }
        />
        <Route path="/movie/:id" element={<MovieDetail movies={movies} />} />
      </Routes>
    </div>
  )
}

export default App
