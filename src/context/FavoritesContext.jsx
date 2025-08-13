// import React, { createContext, useState, useEffect, useContext } from 'react';

// // Create the context
// export const FavoritesContext = createContext();

// // Create the provider component
// export const FavoritesProvider = ({ children }) => {
//   const [favorites, setFavorites] = useState([]);

//   // Load favorites from local storage on initial render
//   useEffect(() => {
//     const storedFavorites = JSON.parse(localStorage.getItem('favorites')) || [];
//     setFavorites(storedFavorites);
//   }, []);

//   // Save favorites to local storage whenever the state changes
//   useEffect(() => {
//     localStorage.setItem('favorites', JSON.stringify(favorites));
//   }, [favorites]);

//   const addFavorite = (movie) => {
//     setFavorites(prevFavorites => [...prevFavorites, movie]);
//   };

//   const removeFavorite = (movieId) => {
//     setFavorites(prevFavorites => prevFavorites.filter(movie => movie.id !== movieId));
//   };

//   const isFavorite = (movieId) => {
//     return favorites.some(movie => movie.id === movieId);
//   };

//   return (
//     <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
//       {children}
//     </FavoritesContext.Provider>
//   );
// };

// // Custom hook for easier access to the context
// export const useFavorites = () => {
//   return useContext(FavoritesContext);
// };
import React, { createContext, useState, useEffect, useContext } from 'react';

// Create the context
export const FavoritesContext = createContext();

// Create the provider component
export const FavoritesProvider = ({ children }) => {
  // Initialize state with data from local storage on initial render
  // Using a function for useState's initial value ensures localStorage is only accessed once
  const [favorites, setFavorites] = useState(() => {
    try {
      const storedFavorites = localStorage.getItem('favorites');
      // Parse stored JSON string, or return an empty array if null/invalid
      return storedFavorites ? JSON.parse(storedFavorites) : [];
    } catch (error) {
      // Handle potential errors during JSON parsing (e.g., malformed data)
      console.error("Error parsing favorites from localStorage:", error);
      return []; // Return empty array to prevent app crash
    }
  });

  // Effect to save favorites to local storage whenever the 'favorites' state changes
  useEffect(() => {
    try {
      localStorage.setItem('favorites', JSON.stringify(favorites));
    } catch (error) {
      // Handle potential errors during localStorage setItem (e.g., storage full)
      console.error("Error saving favorites to localStorage:", error);
    }
  }, [favorites]); // Dependency array: runs whenever 'favorites' state changes

  // Function to add a movie to favorites, preventing duplicates
  const addFavorite = (movie) => {
    setFavorites(prevFavorites => {
      // Check if the movie already exists in favorites to prevent duplicates
      const isAlreadyFavorite = prevFavorites.some(fav => fav.id === movie.id);
      if (isAlreadyFavorite) {
        return prevFavorites; // Return current favorites if movie is already there
      }
      return [...prevFavorites, movie]; // Add new movie if not a duplicate
    });
  };

  // Function to remove a movie from favorites
  const removeFavorite = (movieId) => {
    setFavorites(prevFavorites => prevFavorites.filter(movie => movie.id !== movieId));
  };

  // Helper function to check if a movie is currently a favorite
  const isFavorite = (movieId) => {
    return favorites.some(movie => movie.id === movieId);
  };

  // The value provided to consumers of this context
  const contextValue = {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite, // Make the isFavorite helper available through the context
  };

  return (
    <FavoritesContext.Provider value={contextValue}>
      {children}
    </FavoritesContext.Provider>
  );
};

// Custom hook for easier access to the context
export const useFavorites = () => {
  return useContext(FavoritesContext);
};