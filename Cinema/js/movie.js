const API_KEY = "8b2d5eb6";

const params= new URLSearchParams(window.location.search);
const movieId = params.get("id");

const url = `https://www.omdbapi.com/?apikey=${API_KEY}&i=${movieId}&plot=full`;

fetch(url)
    .then(response => response.json())
    .then(data => {

        if (data.Response === "True") {

            document.querySelector("#movie_title").textContent = data.Title;
            document.querySelector("#movie_year").textContent = data.Year;
            document.querySelector("#movie_genre").textContent = data.Genre;
            document.querySelector("#movie_duration").textContent = data.Runtime;
            document.querySelector("#movie_rating").textContent = "IMDb : " + data.imdbRating;
            document.querySelector("#movie_description").textContent = data.Plot;
            document.querySelector("#movie_director").textContent = "Réalisateur : " + data.Director;
            document.querySelector("#movie_actors").textContent = "Acteurs : " + data.Actors;

            const poster = document.createElement("img");
            poster.src = data.Poster;
            poster.alt = data.Title;

            document.querySelector(".movie_poster").appendChild(poster);

        } else{
            document.querySelector("main").textContent = "Film introuvable!";
        }
    })

    .catch(error => {
        console.error("Erreur :", error);
    });