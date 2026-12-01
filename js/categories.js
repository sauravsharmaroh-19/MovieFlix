
const categoryMovies = document.getElementById("categoryMovies");
const categoryTitle = document.getElementById("categoryTitle");
const categoryMessage = document.getElementById("categoryMessage");

const categorySearchTerms = {
    "Action": ["Avengers", "John Wick", "Mission Impossible"],
    "Comedy": ["The Hangover", "Home Alone", "Mr Bean"],
    "Horror": ["The Conjuring", "Annabelle", "Insidious"],
    "Romance": ["Titanic", "The Notebook", "La La Land"],
    "Thriller": ["Se7en", "Gone Girl", "Shutter Island"],
    "Sci-Fi": ["Interstellar", "The Matrix", "Inception"],
    "Adventure": ["Jumanji", "Jurassic Park", "Indiana Jones"],
    "Animation": ["Toy Story", "Frozen", "Finding Nemo"]
};

// Get movies from OMDb
async function searchCategoryMovies(category) {

    categoryTitle.textContent = category + " Movies";
    categoryMessage.textContent = "Loading movies...";
    categoryMovies.innerHTML = "";

    try {
        const searchTerms = categorySearchTerms[category];

        // Search movie titles using OMDb
        const searchResponses = await Promise.all(
            searchTerms.map(async (term) => {
                const url =
                    `${API_BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(term)}&type=movie`;

                const response = await fetch(url);
                return await response.json();
            })
        );

        // Combine all search results
        const searchResults = searchResponses.flatMap(data =>
            data.Response === "True" ? data.Search : []
        );

        // Remove duplicate movies
        const uniqueMovies = [
            ...new Map(
                searchResults.map(movie => [movie.imdbID, movie])
            ).values()
        ];

        if (uniqueMovies.length === 0) {
            categoryMessage.textContent = "No movies found.";
            return;
        }

        // Get full movie details to check actual genre
        const detailedMovies = await Promise.all(
            uniqueMovies.map(async (movie) => {
                const url =
                    `${API_BASE_URL}?apikey=${API_KEY}&i=${movie.imdbID}`;

                const response = await fetch(url);
                return await response.json();
            })
        );

        // Filter by actual genre
        const matchingMovies = detailedMovies.filter(movie => {
            return movie.Response === "True" &&
                movie.Genre &&
                movie.Genre.toLowerCase().includes(category.toLowerCase());
        });

        categoryMovies.innerHTML = "";

        if (matchingMovies.length === 0) {
            categoryMessage.textContent =
                "No matching movies found. Try another category.";
            return;
        }

        categoryMessage.textContent =
            matchingMovies.length + " movies found.";

        matchingMovies.forEach(movie => {

            const card = document.createElement("div");
            card.className = "movie-card";

            const poster = document.createElement("img");

            poster.src = movie.Poster && movie.Poster !== "N/A"
                ? movie.Poster
                : "images/no-poster.png";

            poster.alt = movie.Title;

            const title = document.createElement("h3");
            title.textContent = movie.Title;

            const year = document.createElement("p");
            year.textContent = "Year: " + movie.Year;

            const genre = document.createElement("p");
            genre.textContent = movie.Genre;

            const link = document.createElement("a");
            link.href = "details.html?id=" +
                encodeURIComponent(movie.imdbID);
            link.textContent = "View Details";

            card.appendChild(poster);
            card.appendChild(title);
            card.appendChild(year);
            card.appendChild(genre);
            card.appendChild(link);

            categoryMovies.appendChild(card);
        });

    } catch (error) {
        console.error("Category error:", error);
        categoryMessage.textContent =
            "Something went wrong. Please try again.";
    }
}

// Add click events to category buttons
document.querySelectorAll(".category-btn").forEach(button => {

    button.addEventListener("click", function () {

        const category = this.dataset.category;

        searchCategoryMovies(category);

    });

});
