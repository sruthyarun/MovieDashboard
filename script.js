async function showMovies() {
   
    const response = await fetch(`https://www.omdbapi.com/?s=avengers&apikey=789e6ace`);
    const data = await response.json();
    console.log(data);
    displayEachMovie(data);

   
}



function displayEachMovie(data) {
    data.Search.forEach(element => {
        console.log(element);

        
        const imdbID = element.imdbID;
        

fetch(`https://www.omdbapi.com/?apikey=789e6ace&i=${imdbID}`)
  .then(response => response.json())
  .then(movie => {
    const imdbRating = movie.imdbRating;
    console.log("Title:", movie.Title);
    console.log("IMDb Rating:", movie.imdbRating);
    document.getElementById('movieCards').innerHTML += `
        <div class="movieCard">

            <img src="${element.Poster}" alt="Movie Poster" id="poster">
            <h2 id="title" placeholder="Movie Title">${element.Title}</h2>
            <p id="rating" placeholder="Movie Rating">IMDB Rating: <span id="imdb">${imdbRating}</span>
            </p>
            <button id="btnAdd" type=" submit" onclick="addToWatchlist('${element.Title}', '${imdbRating}', '${element.Poster}')">Add to Watchlist</button>
        </div>`;
  })
   
  
        
    });
    
         
}
showMovies();



const input = document.getElementById("inputSearch");

input.addEventListener("input", searchMovies);

async function searchMovies() {
    const title = input.value.trim();
    console.log(title);

    if (title === "") {
        document.getElementById("errorDisplay").innerHTML = "<p id='Perror'>Search properly.</p>";
        return;
    }

    const response = await fetch(
        `https://www.omdbapi.com/?apikey=789e6ace&s=${title}`
    );

    const data = await response.json();
    console.log(data);
    console.log(data.Response);
    if (data.Response === "False") {
       
        document.getElementById("errorDisplay").innerHTML = "<p id='Perror'>No movies found.</p>";
        document.getElementById('movieCards').remove();
        return;
    }
     data.Search.forEach(movies => {
        document.getElementById("Perror").innerHTML = "";
        const imdbID = movies.imdbID;
        

    fetch(`https://www.omdbapi.com/?apikey=789e6ace&i=${imdbID}`)
    .then(response => response.json())
     .then(movie => {
    const imdbRating = movie.imdbRating;
        document.getElementById('movieContainer').innerHTML += `<section id="movieCards">

        </section>`;
        document.getElementById('movieCards').innerHTML += `
        <div class="movieCard">

            <img src="${movie.Poster}" alt="Movie Poster" id="poster">
            <h2 id="title" placeholder="Movie Title">${movie.Title}</h2>
            <p id="rating" placeholder="Movie Rating">IMDB Rating: <span id="imdb">${movie.imdbRating}</span>
            </p>
            <button id="btnAdd" type=" submit" onclick="addToWatchlist('${movie.Title}', '${movie.imdbRating}', '${movie.Poster}')">Add to Watchlist</button>
        </div>`;
    });
});

}



async function getRating(imdbID) {
    const response = await fetch(
        `https://www.omdbapi.com/?apikey=789e6ace&i=${imdbID}`
    );

    const movie = await response.json();

    alert(`${movie.Title}\nIMDb Rating: ${movie.imdbRating}`);
}



const watchlist = [];

function addToWatchlist(title, rating, poster) {
    const movie = { title, rating, poster };
    const exists = watchlist.some(item => item.title === movie.title);

    if (!exists) {
        watchlist.push(movie);
        console.log("Movie added!");
    } else {
        alert("Movie is already in the watchlist.");
    }

    console.log(watchlist);


    document.getElementById('watchListContainer').innerHTML = "";
    for (let i = 0; i < watchlist.length; i++) {
        
        const item = watchlist[i];
        console.log(item.Poster);
        console.log(item.title);
        console.log(item.rating);
        document.getElementById('watchListContainer').innerHTML += `
            <div class="watchListItem">
            
                <img src="${item.poster}" alt="Movie Poster" id="poster">
                <h2 id="title" placeholder="Movie Title">${item.title}</h2>
                <p id="rating" placeholder="Movie Rating">IMDB Rating: <span id="imdb">${item.rating}</span></p>
                 
        
        
            </div> `;
    }

}

const movies = [];

const movieForm = document.getElementById("movieForm");
const titleInput = document.getElementById("title");
const ratingInput = document.getElementById("rating");
const movieList = document.getElementById("movieList");
const error = document.getElementById("error");

movieForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = titleInput.value.trim();
    const rating = ratingInput.value.trim();

    if (title === "" || rating === "") {
        error.textContent = "Please fill in all fields.";
        return;
    }

    error.textContent = "";

    const movie = {
        id: Date.now(),
        title,
        rating
    };

    movies.push(movie);

    displayMovies();

    movieForm.reset();
});




function addCustomMovie() {
   const customTitle=document.getElementById("Custitle").value;
   const customRating=document.getElementById("Cusrating").value;
   if (customTitle === "" || customRating === "") {
        alert("Please fill in all fields");
        return
    }

   else if( customRating < 0 || customRating > 10 )
    {
     alert("Rating Scale is 1 to 10");
        return;
    }
    else{
        document.getElementById('movieCards').innerHTML += `
        <div class="movieCard">

            <img src="${0}" alt="Movie Poster" id="poster">
            <h2 id="title" placeholder="Movie Title">${customTitle}</h2>
            <p id="rating" placeholder="Movie Rating">IMDB Rating: <span id="imdb">${customRating}</span>
            </p>
            <button id="btnAdd" type=" submit" onclick="addToWatchlist('${customTitle}', '${customRating}', '${0}')">Add to Watchlist</button>
        </div>`;
    }

    document.getElementById("Custitle").value="";
    document.getElementById("Cusrating").value="";
        
    
}




    

    
