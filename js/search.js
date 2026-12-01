
const searchForm = document.getElementById("movieSearchForm");
const searchInput = document.getElementById("movieSearchInput");
const searchMessage = document.getElementById("searchMessage");
const searchResults = document.getElementById("searchResults");

let currentPage = 1;
let totalPages = 1;
let currentSearch = "";

// Create pagination section
const pagination = document.createElement("div");
pagination.className = "pagination";
pagination.innerHTML = `
    <button id="previousPage">Previous</button>
    <span id="pageNumber">Page 1</span>
    <button id="nextPage">Next</button>
`;

searchResults.after(pagination);

const previousButton = document.getElementById("previousPage");
const nextButton = document.getElementById("nextPage");
const pageNumber = document.getElementById("pageNumber");

// Search movies
async function searchMovies(page = 1) {

    if (!currentSearch) return;

    currentPage = page;

    searchMessage.innerHTML = `
    <span class="loader"></span>
    Loading movies...
    `;
    searchResults.innerHTML = "";

    try {
        const url =
            `${API_BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(currentSearch)}&type=movie&page=${currentPage}`;

        const response = await fetch(url);
        const data = await response.json();

        if (data.Response !== "True") {
            searchMessage.textContent = data.Error === "Movie not found!"
                ? "😔 No movies found. Try another movie name."
                : `⚠️ Search failed: ${data.Error || "Unexpected API response."}`;

            pagination.style.display = "none";
            return;
        }

        const movies = data.Search;

        const totalResults = Number(data.totalResults);
        totalPages = Math.ceil(totalResults / 10);

        searchMessage.textContent =
            `${totalResults} movies found.`;

        movies.forEach(movie => {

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

            const link = document.createElement("a");
            link.href = "details.html?id=" +
                encodeURIComponent(movie.imdbID);
            link.textContent = "View Details";

            card.appendChild(poster);
            card.appendChild(title);
            card.appendChild(year);
            card.appendChild(link);

            searchResults.appendChild(card);
        });

        // Update pagination
        pagination.style.display = "flex";

        pageNumber.textContent =
            `Page ${currentPage} of ${totalPages}`;

        previousButton.disabled = currentPage === 1;
        nextButton.disabled = currentPage >= totalPages;

    } catch (error) {

        console.error("Search error:", error);

        searchMessage.textContent =
            "⚠️ Something went wrong. Please check your internet connection and try again.";

        pagination.style.display = "none";
    }
}

// Search form submit
searchForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const searchTerm = searchInput.value.trim();

    if (!searchTerm) {
        searchMessage.textContent =
            "Please enter a movie name.";
        return;
    }

    currentSearch = searchTerm;
    searchMovies(1);
});

// Previous page
previousButton.addEventListener("click", function () {

    if (currentPage > 1) {
        searchMovies(currentPage - 1);
    }

});

// Next page
nextButton.addEventListener("click", function () {

    if (currentPage < totalPages) {
        searchMovies(currentPage + 1);
    }

});

// Hide pagination initially
pagination.style.display = "none";

// Run searches submitted from the homepage.
const initialSearch = new URLSearchParams(window.location.search).get("query");
if (initialSearch && initialSearch.trim()) {
    searchInput.value = initialSearch.trim();
    currentSearch = searchInput.value;
    searchMovies(1);
}
