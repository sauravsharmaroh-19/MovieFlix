
console.log("MovieFlix details.js loaded!");

// Get movie ID from URL
const urlParams = new URLSearchParams(window.location.search);
const movieId = urlParams.get("id");

// Load movie details
async function loadMovieDetails() {

    const container = document.getElementById("movieDetails");

    if (!movieId) {
        container.textContent = "Movie ID not found!";
        return;
    }

    try {

        const url =
            `${window.MOVIE_CONFIG.API_BASE_URL}?apikey=${window.MOVIE_CONFIG.API_KEY}&i=${encodeURIComponent(movieId)}&plot=full`;

        const response = await fetch(url);
        const movie = await response.json();

        if (movie.Response === "False") {
            container.textContent = movie.Error;
            return;
        }

        displayMovieDetails(movie);

    } catch (error) {

        console.error("Error:", error);
        container.textContent = "Unable to load movie details.";

    }
}


// Display movie information
function displayMovieDetails(movie) {

    const container = document.getElementById("movieDetails");

    const poster =
        movie.Poster && movie.Poster !== "N/A"
            ? movie.Poster
            : "https://placehold.co/400x600?text=No+Poster";

    container.innerHTML = `
        <div class="details-container">

            <div class="details-poster">
                <img src="${poster}" alt="Movie poster">
            </div>

            <div class="details-info">

                <h1>${movie.Title}</h1>

                <p>${movie.Year} | ${movie.Runtime}</p>

                <p><strong>Genre:</strong> ${movie.Genre}</p>

                <p><strong>Director:</strong> ${movie.Director}</p>

                <p><strong>Actors:</strong> ${movie.Actors}</p>

                <p><strong>IMDb Rating:</strong> ⭐ ${movie.imdbRating}</p>

                <h3>Story</h3>

                <p>${movie.Plot}</p>

                <button id="favouriteButton" class="favourite-button">
                    ❤️ Add to Favourites
                </button>

                <a href="search.html" class="back-button">
                    ← Back to Search
                </a>

            </div>

        </div>
    `;

    const button = document.getElementById("favouriteButton");

    button.addEventListener("click", function () {
        addToFavourites(movie);
    });

}


// Add movie to LocalStorage
function addToFavourites(movie) {

    try {

        let favourites = JSON.parse(
            localStorage.getItem("movieFavourites") || "[]"
        );

        // Prevent duplicates
        const alreadySaved = favourites.some(
            item => item.imdbID === movie.imdbID
        );

        if (alreadySaved) {
            alert("This movie is already in your favourites!");
            return;
        }

        const favouriteMovie = {
            imdbID: movie.imdbID,
            Title: movie.Title,
            Year: movie.Year,
            Poster: movie.Poster,
            Genre: movie.Genre,
            imdbRating: movie.imdbRating
        };

        favourites.push(favouriteMovie);

        localStorage.setItem(
            "movieFavourites",
            JSON.stringify(favourites)
        );

        alert("❤️ Movie added to favourites successfully!");

        console.log("Saved favourites:", favourites);

    } catch (error) {

        console.error("LocalStorage error:", error);
        alert("Unable to save favourite movie.");

    }

}


// Start application
document.addEventListener("DOMContentLoaded", loadMovieDetails);
