// Replace with your actual OMDb API key
const API_KEY = '2bc2e42d';
const movieTitle = 'Inception';

// Construct the URL for the API request
const apiUrl = `http://www.omdbapi.com/?apikey=${API_KEY}&t=${movieTitle}`;

// Use the fetch() API to get the data
fetch(apiUrl)
    .then(response => {
        // Check if the response was successful
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        // Parse the JSON response
        return response.json();
    })
    .then(data => {
        // Check if the movie was found
        if (data.Response === 'False') {
            document.getElementById('movie-details').innerHTML = `<p>Error: ${data.Error}</p>`;
            return;
        }

        // Get the HTML element to display the movie details
        const movieDetailsDiv = document.getElementById('movie-details');

        // Create a new HTML structure with the fetched data
        const movieHtml = `
            <h2>${data.Title} (${data.Year})</h2>
            <img src="${data.Poster}" alt="${data.Title} Poster">
            <p><strong>Genre:</strong> ${data.Genre}</p>
            <p><strong>Director:</strong> ${data.Director}</p>
            <p><strong>Plot:</strong> ${data.Plot}</p>
            <p><strong>IMDb Rating:</strong> ${data.imdbRating}</p>
        `;

        // Insert the HTML into the div
        movieDetailsDiv.innerHTML = movieHtml;
    })
    .catch(error => {
        // Handle any errors that occurred during the fetch
        console.error('Fetch error:', error);
        document.getElementById('movie-details').innerHTML = `<p>An error occurred while fetching movie data.</p>`;
    });