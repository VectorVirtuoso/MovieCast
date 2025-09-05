import React, { useState, useRef } from 'react';
import axios from 'axios';
import SearchBar from './components/SearchBar.jsx';
import MovieCard from './components/MovieCard.jsx';
import MovieDetails from './components/MovieDetails.jsx';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const App = () => {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const detailRef = useRef(null);

  const handleSearch = async (query) => {
    const res = await axios.get(`https://api.themoviedb.org/3/search/movie`, {
      params: { api_key: API_KEY, query },
    });
    setMovies(res.data.results);
    setSelectedMovie(null);
  };

  const fetchMovieDetails = async (movieId) => {
    const [details, credits, providers] = await Promise.all([
      axios.get(`https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}`),
      axios.get(`https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${API_KEY}`),
      axios.get(`https://api.themoviedb.org/3/movie/${movieId}/watch/providers?api_key=${API_KEY}`),
    ]);

    setSelectedMovie({
      ...details.data,
      cast: credits.data.cast,
      providers: providers.data.results.IN?.flatrate || [],
    });

    // Scroll to details smoothly
    setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="app-container">
      <h1>🎬 MovieCast</h1>
      <SearchBar onSearch={handleSearch} />
      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} onClick={() => fetchMovieDetails(movie.id)} />
        ))}
      </div>
      <div ref={detailRef}>
        {selectedMovie && <MovieDetails movie={selectedMovie} />}
      </div>
    </div>
  );
};

export default App;