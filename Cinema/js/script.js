const tendance = ["Hunger-Games:-sunrise-on-the-reaping", "godzilla-minus-zero", "Jupiter&y=2026", "spider-man:brand-new-day", "the-odyssey", "project-hail-mary"]
<<<<<<< HEAD

const API_KEY ="8b2d5eb6";
const url = `https://www.omdbapi.com/?apikey=${API_KEY}&t=`;
const main = document.querySelector(".top_film");
let films = [];
let filmActuel =0;

const poster = document.querySelector("#film-poster");
const title = document.querySelector("#film-title");
const year = document.querySelector("#film-year");
const genre = document.querySelector("#film-genre");
const plot = document.querySelector("#film-plot");
const prev = document.querySelector("#prev");
const next = document.querySelector("#next");


Promise.all(
    tendance.map(film => {
        return fetch(url + encodeURIComponent(film))
            .then(response => response.json());
    })
)
.then(data => {
    films = data.filter(film => film.Response === "True");

    console.log(films);

    afficherFilm();
})
.catch(error => {
    console.log("Erreur :", error);
});


function afficherFilm() {
    const film = films[filmActuel];

    poster.src = film.Poster;
    poster.alt = film.Title;

    title.textContent = film.Title;
    year.textContent = "Année : " + film.Year;
    genre.textContent = "Genre : " + film.Genre;
    plot.textContent = "Synopsis : " + film.Plot;
}

///pour la fleche next=>:
next.addEventListener("click", () => {
    filmActuel++;

    if (filmActuel >= films.length) {
        filmActuel =0;
    }

    afficherFilm();
});

///pour la fleche précédent<=:
prev.addEventListener("click", () => {
    filmActuel--;

    if (filmActuel < 0) {
        filmActuel = films.length -1;
        
    }

    afficherFilm();
});
//getMovie();
=======

const API_KEY ="8b2d5eb6";
const url = `https://www.omdbapi.com/?apikey=${API_KEY}&`;
const main = document.querySelector(".top_film");

tendance.forEach(film => {
    fetch(url + "t=" + film)
    .then(response => response.json())
    .then(data => {
        if (data.Response === "True") {
            console.log(data);
            
            const card = document.createElement("div");
            card.classList.add("film_presentation")
        
            const title = document.createElement("h2");
            title.textContent = data.Title;

            const poster = document.createElement("img");
            poster.src = data.Poster;

            console.log(data.Title, data.Poster);
            poster.alt = data.Title;
            poster.width = 200;

            const year = document.createElement("p");
            year.textContent = "Année : " + data.Year;

            const genre = document.createElement("p");
            genre.textContent = "Genre : " + data.Genre;

            const plot = document.createElement("p");
            plot.textContent = "Synopsis : " + data.Plot;


            card.appendChild(title);
            card.appendChild(poster);
            card.appendChild(year);
            card.appendChild(genre);
            card.appendChild(plot);
            main.appendChild(card);

        } else {
            console.log(data.Error);
        }
    
    })
    .catch(error => {
        console.log("Erreur :", error);
    });
})
//getMovie();
>>>>>>> b65fc005fc220f5ffe9e25b71381ea25ce52bc5c
