import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getMovies } from "../api/movies";

/**
 * HomePage component
 * Displays trending movies with search, genre filter, and hero slider
 */
function HomePage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sliderIndex, setSliderIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterGenre, setFilterGenre] = useState("");

  // Fetch movies on mount
  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      const data = await getMovies();
      setMovies(data);
      setLoading(false);
    };
    fetchMovies();
  }, []);

  // Auto slider for first 4 movies
  useEffect(() => {
    if (movies.length === 0) return;
    const interval = setInterval(() => {
      setSliderIndex(prev => (prev + 1) % 4);
    }, 5000);
    return () => clearInterval(interval);
  }, [movies]);

  const handleNextSlide = () => setSliderIndex(prev => (prev + 1) % 4);
  const handlePrevSlide = () => setSliderIndex(prev => (prev - 1 + 4) % 4);

  const genres = [...new Set(movies.map(movie => movie.genre))];

  const filteredMovies = movies.filter(movie => {
    const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = filterGenre === "" || movie.genre === filterGenre;
    return matchesSearch && matchesGenre;
  });

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: "80vh" }}>
        <div className="spinner-border text-danger" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  const sliderMovie = movies[sliderIndex];

  return (
    <div>
      {/* Hero Slider */}
      {sliderMovie && (
        <div
          className="hero-banner p-5 text-white position-relative"
          style={{
            backgroundImage: `url(${sliderMovie.imageUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: "60vh",
            display: "flex",
            alignItems: "center"
          }}
        >
          <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.5)" }} />
          <div className="container" style={{ zIndex: 1 }}>
            <h1 className="display-4 fw-bold">{sliderMovie.title}</h1>
            <p className="lead">{sliderMovie.description.substring(0, 150)}...</p>
            <Link to={`/movie/${sliderMovie.id}`} className="btn btn-danger btn-lg">
              Watch Now
            </Link>
          </div>
          <button
            className="btn btn-dark position-absolute top-50 start-0 translate-middle-y ms-3"
            style={{ zIndex: 2 }}
            onClick={handlePrevSlide}
          >
            &#10094;
          </button>
          <button
            className="btn btn-dark position-absolute top-50 end-0 translate-middle-y me-3"
            style={{ zIndex: 2 }}
            onClick={handleNextSlide}
          >
            &#10095;
          </button>
        </div>
      )}

      {/* Search and Filter */}
      <div className="container mt-4">
        <h2 className="mb-3">Trending Now</h2>
        <div className="d-flex justify-content-between mb-4">
          <input
            type="text"
            className="form-control me-2"
            placeholder="Search movies..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
          <select
            className="form-select"
            value={filterGenre}
            onChange={e => setFilterGenre(e.target.value)}
          >
            <option value="">All Genres</option>
            {genres.map(genre => (
              <option key={genre} value={genre}>{genre}</option>
            ))}
          </select>
        </div>

        {/* Movie Grid */}
        <div className="row">
          {filteredMovies.map(movie => (
            <div key={movie.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
              <Link to={`/movie/${movie.id}`} className="text-decoration-none">
                <div className="card movie-card h-100 shadow-sm">
                  <img src={movie.imageUrl} className="card-img-top" alt={movie.title} />
                  <div className="card-body">
                    <h5 className="card-title text-truncate">{movie.title}</h5>
                    <p className="card-text text-muted">Rating: {movie.rating}</p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HomePage;
