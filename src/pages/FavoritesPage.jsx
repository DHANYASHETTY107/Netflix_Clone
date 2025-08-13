import React from "react";
import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

/**
 * FavoritesPage component
 * Displays all favorite movies added by the user
 * Allows removal of movies from favorites
 */
function FavoritesPage() {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <div className="container mt-4">
      <h1 className="mb-4">My Favorites</h1>

      {favorites.length === 0 ? (
        <p>You haven't added any movies to your favorites yet.</p>
      ) : (
        <div className="row">
          {favorites.map((movie) => (
            <div key={movie.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
              <div className="card movie-card h-100 shadow-sm">
                <Link
                  to={`/movie/${movie.id}`}
                  className="text-decoration-none text-dark"
                >
                  <img
                    src={movie.imageUrl}
                    className="card-img-top"
                    alt={movie.title}
                  />
                  <div className="card-body">
                    <h5 className="card-title text-truncate">{movie.title}</h5>
                  </div>
                </Link>
                <div className="card-footer">
                  <button
                    onClick={() => removeFavorite(movie.id)}
                    className="btn btn-danger btn-sm w-100"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FavoritesPage;
