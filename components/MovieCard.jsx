import React from 'react';

const MovieCard = ({ movie, onClick }) => {
  const posterURL = movie.poster_path
    ? `https://image.tmdb.org/t/p/w200${movie.poster_path}`
    : 'https://via.placeholder.com/200x300?text=No+Image';

  return (
    <div className="movie-card" onClick={onClick}>
      <img className="movie-poster" src={posterURL} alt={movie.title} />
      <p><strong>{movie.title}</strong></p>
      <p>⭐ {movie.vote_average}</p>
    </div>
  );
};

export default MovieCard;