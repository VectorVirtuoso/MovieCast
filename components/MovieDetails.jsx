import React from 'react';

const MovieDetails = ({ movie }) => {
  const posterURL = movie.poster_path
    ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
    : 'https://via.placeholder.com/300x450?text=No+Image';

  return (
    <div className="movie-details">
      <h2>{movie.title}</h2>
      <img src={posterURL} alt={movie.title} className="movie-poster" />
      <p><strong>Overview:</strong> {movie.overview}</p>
      <p><strong>Release Date:</strong> {movie.release_date}</p>
      <p><strong>Rating:</strong> {movie.vote_average}</p>

      <h3>Top Cast:</h3>
      <ul className="cast-list">
        {movie.cast.map((actor) => (
          <li key={actor.id}>{actor.name} as {actor.character}</li>
        ))}
      </ul>

      {movie.providers.length > 0 && (
        <>
          <h3>Available On:</h3>
          <div className="provider-logos">
            {movie.providers.map((provider) => (
              <img
                key={provider.provider_id}
                src={`https://image.tmdb.org/t/p/original${provider.logo_path}`}
                alt={provider.provider_name}
                title={provider.provider_name}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default MovieDetails;