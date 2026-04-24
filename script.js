const API_KEY = "615dd274";

console.log(API_KEY);

let searchInput = document.getElementById("searchInput");
let searchBtn = document.getElementById("searchBtn");
let movieDisplay = document.getElementById("movieDisplay");

function searchMovie() {
    let movieName = searchInput.value.trim();
    if (movieName === "") {
        alert("Please enter a movie name");
        return;
    }

    movieDisplay.innerHTML = '<p class="loading">Searching for movie...</p>';

    let apiUrl = `http://www.omdbapi.com/?t=${movieName}&apikey=${API_KEY}`;  // ← FIXED!

    fetchMovieData(apiUrl);
}

function fetchMovieData(url) {
    console.log("Fetching data from:", url);
    
    fetch(url)
        .then(function(response) {
            console.log("Response received!");
            console.log("Response object:", response);
            console.log("Status code:", response.status);
            
            return response.json();
        })
        .then(function(data) {
            console.log("Data converted to JavaScript!");
            console.log("Full data object:", data);
            console.log("Response status:", data.Response);
            
            if (data.Response === "True") {
                console.log("Movie found! Displaying...");
                displayMovie(data);
            } else {
                console.log("Movie not found!");
                console.log("Error message:", data.Error);
                showError(data.Error);
            }
        })
        .catch(function(error) {
            console.log("Network error occurred!");
            console.log("Error:", error);
            showError("Network error. Please check your internet connection.");
        });
}

function showError(message) {
    console.log("Displaying error:", message);
    
    movieDisplay.innerHTML = `
        <p class="error">❌ ${message}</p>
    `;
}

searchBtn.addEventListener("click", searchMovie);

searchInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        searchMovie();
    }
});

console.log("Event listeners added. Ready to search movies!");

function displayMovie(movie) {
    console.log("=== DISPLAYING MOVIE ===");
    console.log("Full movie data:", movie);
    console.log("Title:", movie.Title);
    console.log("Year:", movie.Year);
    console.log("Poster URL:", movie.Poster);
    console.log("Plot:", movie.Plot);
    console.log("Rating:", movie.imdbRating);
    console.log("Director:", movie.Director);
    console.log("Actors:", movie.Actors);
    console.log("Genre:", movie.Genre);
    console.log("Runtime:", movie.Runtime);
    
    movieDisplay.innerHTML = "";
    console.log("Container cleared. Building movie card...");
    
    let movieCard = document.createElement("div");
    movieCard.className = "movie-card";
    console.log("Created movie card container");
    
    let poster = document.createElement("img");
    poster.src = movie.Poster;
    poster.alt = movie.Title + " poster";
    poster.className = "movie-poster";
    console.log("Created poster image element");
    
    let movieInfo = document.createElement("div");
    movieInfo.className = "movie-info";
    console.log("Created movie info container");
    
    let title = document.createElement("h2");
    title.className = "movie-title";
    title.textContent = movie.Title;
    console.log("Created title element");
    
    let metaInfo = document.createElement("div");
    metaInfo.className = "movie-meta";
    console.log("Created meta info container");
    
    let year = document.createElement("span");
    year.className = "movie-year";
    year.textContent = movie.Year;
    console.log("Created year element");
    
    let rating = document.createElement("span");
    rating.className = "movie-rating";
    rating.textContent = "⭐ " + movie.imdbRating + "/10";
    console.log("Created rating element");
    
    metaInfo.appendChild(year);
    metaInfo.appendChild(rating);
    console.log("Year and rating added to meta container");
    
    let plot = document.createElement("p");
    plot.className = "movie-plot";
    plot.textContent = movie.Plot;
    console.log("Created plot element");
    
    let details = document.createElement("div");
    details.className = "movie-details";
    console.log("Created details container");
    
    details.innerHTML = `
        <p><span>Director:</span> ${movie.Director}</p>
        <p><span>Actors:</span> ${movie.Actors}</p>
        <p><span>Genre:</span> ${movie.Genre}</p>
        <p><span>Runtime:</span> ${movie.Runtime}</p>
    `;
    console.log("Details HTML added");
    
    movieInfo.appendChild(title);
    movieInfo.appendChild(metaInfo);
    movieInfo.appendChild(plot);
    movieInfo.appendChild(details);
    console.log("All info elements assembled");
    
    movieCard.appendChild(poster);
    movieCard.appendChild(movieInfo);
    console.log("Poster and info added to card");
    
    movieDisplay.appendChild(movieCard);
    console.log("=== MOVIE DISPLAYED SUCCESSFULLY ===");
}