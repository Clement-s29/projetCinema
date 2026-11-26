const API_KEY = "8b2d5eb6";

const url = `https://www.omdbapi.com/?apikey=${API_KEY}&t=404:error-not-found`;

const lienFilm = document.querySelector("#lien-film-404");

fetch(url)
    .then(response => response.json())
    .then(data => {

        console.log(data)

        if (data.Response === "True") {
            const affiche404 = document.createElement("img");
            lienFilm.href = "movie.html?id=" + data.imdbID;
            lienFilm.title = "Déplacement vers la page : " + data.Title
            affiche404.src = data.Poster;
            affiche404.alt = data.Title;
            document.querySelector("#film_404").appendChild(affiche404)
        } else{
            document.querySelector("main").textContent = "Film introuvable!";
        }
    })

    .catch(error => {
        console.error("Erreur :", error);
    });