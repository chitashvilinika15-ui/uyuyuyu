const movies = [
    {
        id: 1,
        name: "Avatar",
        genre: "Action",
        year: 2009,
        rating: 7.9,
        duration: "162 min",
        image: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
        description: "A marine travels to a beautiful alien world."
    },
    {
        id: 2,
        name: "Titanic",
        genre: "Drama",
        year: 1997,
        rating: 7.9,
        duration: "194 min",
        image: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
        description: "A love story on a famous ship."
    },
    {
        id: 3,
        name: "Joker",
        genre: "Drama",
        year: 2019,
        rating: 8.4,
        duration: "122 min",
        image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
        description: "A man becomes the famous Joker."
    },
    {
        id: 4,
        name: "The Dark Knight",
        genre: "Action",
        year: 2008,
        rating: 9.0,
        duration: "152 min",
        image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        description: "Batman fights against the Joker."
    },
    {
        id: 5,
        name: "Frozen",
        genre: "Comedy",
        year: 2013,
        rating: 7.4,
        duration: "102 min",
        image: "https://image.tmdb.org/t/p/w500/kgwjIb2JDHRhNk13lmSxiClFjVk.jpg",
        description: "Two sisters discover the power of love."
    },
    {
        id: 6,
        name: "IT",
        genre: "Horror",
        year: 2017,
        rating: 7.3,
        duration: "135 min",
        image: "https://image.tmdb.org/t/p/w500/9E2y5Q7WlCVNEhP5GiVTjhEhx1o.jpg",
        description: "A scary clown terrorizes a small town."
    },
    {
        id: 7,
        name: "Avengers",
        genre: "Action",
        year: 2012,
        rating: 8.0,
        duration: "143 min",
        image: "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
        description: "Heroes come together to save the world."
    },
    {
        id: 8,
        name: "The Lion King",
        genre: "Drama",
        year: 2019,
        rating: 6.8,
        duration: "118 min",
        image: "https://image.tmdb.org/t/p/w500/dzBtMocZuJbjLOXvrl4zGYigDzh.jpg",
        description: "A young lion becomes the king."
    },
    {
        id: 9,
        name: "Interstellar",
        genre: "Drama",
        year: 2014,
        rating: 8.7,
        duration: "169 min",
        image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        description: "A team travels through space to save humanity."
    },
    {
        id: 10,
        name: "Scream",
        genre: "Horror",
        year: 1996,
        rating: 7.4,
        duration: "111 min",
        image: "https://image.tmdb.org/t/p/w500/3O3qSGmjRGc10hMwFul8WDxKE5t.jpg",
        description: "A mysterious killer scares a group of friends."
    }
];

let favorites = [];
let selectedGenre = "All";
function renderMovies(movieList) {
    const container = document.querySelector("#movieContainer");
    container.innerHTML = "";
    movieList.forEach(function(movie) {
        container.innerHTML += `
            <div class="movie-card">
                <span class="rating">⭐ ${movie.rating}</span>

                <img src="${movie.image}" alt="${movie.name}">

                <div class="movie-info">
                    <h3>${movie.name}</h3>
                    <p>Genre: ${movie.genre}</p>
                    <p>Year: ${movie.year}</p>
                    <p>Duration: ${movie.duration}</p>
                    <p>${movie.description}</p>

                    <button onclick="bookMovie('${movie.name}')">
                        Book Ticket
                    </button>

                    <button onclick="addToFavorites(${movie.id})">
                        Add to Favorites
                    </button>

                    <button onclick="showTrailer('${movie.name}')">
                        Watch Trailer
                    </button>
                </div>
            </div>
        `;
    });
}

function searchMovies() {
    const searchValue = document.querySelector("#search").value.toLowerCase();
    let result = movies.filter(function(movie) {
        return movie.name.toLowerCase().includes(searchValue);
    });
    if (selectedGenre !== "All") {
        result = result.filter(function(movie) {
            return movie.genre === selectedGenre;
        });
    }
    renderMovies(result);
}

document.querySelector("#search").addEventListener("input", searchMovies);

document.querySelectorAll(".filter").forEach(function(button) {
    button.addEventListener("click", function() {
        selectedGenre = button.dataset.genre;
        searchMovies();
    });
});

document.querySelector("#lowSort").addEventListener("click", function() {
    let sortedMovies = [...movies];

    sortedMovies.sort(function(a, b) {
        return a.rating - b.rating;
    });

    renderMovies(sortedMovies);
});

document.querySelector("#highSort").addEventListener("click", function() {
    let sortedMovies = [...movies];

    sortedMovies.sort(function(a, b) {
        return b.rating - a.rating;
    });

    renderMovies(sortedMovies);
});

function addToFavorites(id) {
    let movie = movies.find(function(movie) {
        return movie.id === id;
    });

    let alreadyAdded = favorites.find(function(item) {
        return item.id === id;
    });

    if (alreadyAdded) {
        alert("This movie is already in Favorites!");
    } else {
        favorites.push(movie);
        renderFavorites();
    }
}

function removeFromFavorites(id) {
    let index = favorites.findIndex(function(movie) {
        return movie.id === id;
    });
    if (index !== -1) {
        favorites.splice(index, 1);
    }
    renderFavorites();
}

function renderFavorites() {
    const container = document.querySelector("#favoriteContainer");
    container.innerHTML = "";
    favorites.forEach(function(movie) {
        container.innerHTML += `
            <div class="movie-card">
                <img src="${movie.image}" alt="${movie.name}">
                <div class="movie-info">
                    <h3>${movie.name}</h3>
                    <p>⭐ ${movie.rating}</p>
                    <button onclick="removeFromFavorites(${movie.id})">
                        Remove
                    </button>
                </div>
            </div>
        `;
    });

    document.querySelector("#favCount").textContent = favorites.length;
}

document.querySelector("#clearFav").addEventListener("click", function() {
    favorites = [];
    renderFavorites();
});

function showTrailer(name) {
    alert("You are watching the trailer for " + name);
}

function bookMovie(name) {
    document.querySelector("#movieSelect").value = name;
    document.querySelector("#booking").scrollIntoView({
        behavior: "smooth"
    });
}

function calculatePrice() {
    let tickets = Number(document.querySelector("#ticketCount").value);
    let price = tickets * 10;
    if (tickets >= 4) {
        price = price - (price * 15 / 100);
    }
    document.querySelector("#totalPrice").textContent = price.toFixed(2);
    return price;
}

document.querySelector("#ticketCount").addEventListener("input", calculatePrice);
document.querySelector("#bookingForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.querySelector("#userName").value;
    let tickets = Number(document.querySelector("#ticketCount").value);
    let price = calculatePrice();

    if (name === "" || tickets < 1) {
        alert("Please enter your information!");
    } else {
        alert("Booking successfully completed!");

        console.log("Customer: " + name);
        console.log("Total tickets: " + tickets);
        console.log("Total price: $" + price);
        
        document.querySelector("#bookingForm").reset();
        document.querySelector("#totalPrice").textContent = "0";
    }
});

document.querySelector("#darkBtn").addEventListener("click", function() {
    document.body.classList.toggle("light");
});
const topBtn = document.querySelector("#topBtn");
window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

renderMovies(movies);
renderFavorites();
