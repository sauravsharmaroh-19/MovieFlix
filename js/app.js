
console.log("MovieFlix app.js loaded!");

// Check API configuration
if (!window.MOVIE_CONFIG) {
    console.error("ERROR: config.js is not loaded!");
}

// Fetch movies
async function fetchMovies(searchTerm) {

    try {

        const url =
            `${window.MOVIE_CONFIG.API_BASE_URL}?apikey=${window.MOVIE_CONFIG.API_KEY}&s=${encodeURIComponent(searchTerm)}&type=movie`;

        console.log("Fetching:", searchTerm);

        const response = await fetch(url);
        const data = await response.json();

        console.log("API Response:", data);

        if (data.Response === "True") {
            return data.Search;
        }

        console.error("OMDb Error:", data.Error);
        return [];

    } catch (error) {

        console.error("Fetch Error:", error);
        return [];

    }
}


// Display movie cards
function displayMovies(movies, containerId) {

    const container = document.getElementById(containerId);

    if (!container) {
        console.error("Missing HTML container:", containerId);
        return;
    }

    container.innerHTML = "";

    if (!movies || movies.length === 0) {
        container.innerHTML = "<p>No movies found. Please try again.</p>";
        return;
    }

    movies.forEach(movie => {

        const poster =
            movie.Poster && movie.Poster !== "N/A"
                ? movie.Poster
                : "https://placehold.co/300x450?text=No+Poster";

        const card = document.createElement("div");

        card.className = "movie-card";

        const link = document.createElement("a");
        link.href = `details.html?id=${encodeURIComponent(movie.imdbID)}`;

        const image = document.createElement("img");
        image.src = poster;
        image.alt = movie.Title;
        image.loading = "lazy";

        const title = document.createElement("h3");
        title.textContent = movie.Title;

        const year = document.createElement("p");
        year.textContent = movie.Year;

        link.append(image, title, year);
        card.appendChild(link);
        container.appendChild(card);

    });

}


// Load homepage
async function loadHomepageMovies() {

    console.log("Loading homepage movies...");

    const popular = await fetchMovies("Avengers");
    displayMovies(popular, "popularMovies");

    const trending = await fetchMovies("Spider-Man");
    displayMovies(trending, "trendingMovies");

    const topRated = await fetchMovies("Batman");
    displayMovies(topRated, "topRatedMovies");

    console.log("Homepage loading completed!");

}


// Start application
document.addEventListener("DOMContentLoaded", () => {

    console.log("Homepage is ready!");

    if (!window.MOVIE_CONFIG) {
        return;
    }

    loadHomepageMovies();

});
