
const favouriteMoviesContainer = document.getElementById("favouriteMovies");

function getFavourites() {
    return JSON.parse(localStorage.getItem("movieFavourites")) || [];
}

function displayFavouriteMovies() {
    const favourites = getFavourites();

    favouriteMoviesContainer.innerHTML = "";

    if (favourites.length === 0) {
        favouriteMoviesContainer.innerHTML =
            "<p>You haven't added any favourite movies yet. ❤️</p>";
        return;
    }

    favourites.forEach(movie => {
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

        const rating = document.createElement("p");
        rating.textContent = "IMDb Rating: " + (movie.imdbRating || "N/A");

        const detailsLink = document.createElement("a");
        detailsLink.href = "details.html?id=" + encodeURIComponent(movie.imdbID);
        detailsLink.textContent = "View Details";

        const removeButton = document.createElement("button");
        removeButton.className = "remove-button";
        removeButton.textContent = "Remove ❤️";

        removeButton.addEventListener("click", function () {
            removeFavourite(movie.imdbID);
        });

        card.appendChild(poster);
        card.appendChild(title);
        card.appendChild(year);
        card.appendChild(rating);
        card.appendChild(detailsLink);
        card.appendChild(removeButton);

        favouriteMoviesContainer.appendChild(card);
    });
}

function removeFavourite(movieID) {
    let favourites = getFavourites();

    favourites = favourites.filter(movie => movie.imdbID !== movieID);

    localStorage.setItem("movieFavourites", JSON.stringify(favourites));

    displayFavouriteMovies();
}

// Display saved movies when the page loads
displayFavouriteMovies();
