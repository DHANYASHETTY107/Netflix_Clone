import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getMovieById } from "../api/movies";
import { useFavorites } from "../context/FavoritesContext";

function MovieDetailsPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState("");
  const [buttonDisabled, setButtonDisabled] = useState(false);

  const { favorites, addFavorite, removeFavorite } = useFavorites();
  const isFavorite = favorites.some(fav => fav.id === Number(id));

  useEffect(() => {
    const fetchMovie = async () => {
      setLoading(true);
      const data = await getMovieById(id);
      setMovie(data);
      setButtonDisabled(isFavorite);
      setLoading(false);
    };
    fetchMovie();
  }, [id, isFavorite]);

  const handleToggleFavorite = () => {
    if (!isFavorite) {
      addFavorite(movie);
      setNotification(`${movie.title} added to favorites!`);
      setButtonDisabled(true);
    } else {
      removeFavorite(movie.id);
      setNotification(`${movie.title} removed from favorites.`);
      setButtonDisabled(false);
    }

    // Hide notification after 3 seconds
    setTimeout(() => setNotification(""), 3000);
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: "80vh" }}>
        <div className="spinner-border text-danger" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!movie) {
    return <div className="text-center mt-5">Movie not found.</div>;
  }

  return (
    <div className="container movie-details-page mt-4">
      {notification && (
        <div className="alert alert-success text-center">{notification}</div>
      )}

      <div className="row">
        <div className="col-md-4">
          <img src={movie.imageUrl} alt={movie.title} className="img-fluid rounded shadow" />
        </div>

        <div className="col-md-8">
          <h1 className="display-4">{movie.title}</h1>
          <p className="text-muted">{movie.genre} | {movie.releaseDate}</p>
          <p className="lead">{movie.description}</p>
          <div className="mb-3">
            <span className="badge bg-warning text-dark">Rating: {movie.rating} / 10</span>
          </div>

          <button
            onClick={handleToggleFavorite}
            className={`btn ${isFavorite ? "btn-danger" : "btn-primary"}`}
            disabled={buttonDisabled && !isFavorite}
          >
            {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MovieDetailsPage;
