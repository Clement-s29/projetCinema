const tendance = ["Hunger-Games:-sunrise-on-the-reaping", "godzilla-minus-zero", "Jupiter&y=2026", "spider-man:brand-new-day", "the-odyssey", "project-hail-mary"];
const url = `https://www.omdbapi.com/?apikey=${API_KEY}&`;
const main = document.querySelector(".top_film");
let films = [];
let filmActuel =0;

const poster = document.querySelector("#film-poster");
const title = document.querySelector("#film-title");
const year = document.querySelector("#film-year");
const genre = document.querySelector("#film-genre");
const plot = document.querySelector("#film-plot");
const lienFilm = document.querySelector("#lien-film");
const prev = document.querySelector("#prev");
const next = document.querySelector("#next");
const note = document.querySelector("#notation");


Promise.all(
    tendance.map(film => {
        return fetch(url + "t=" + film)
            .then(response => response.json());
    })
)
.then(data => {
    films = data.filter(film => film.Response === "True");

    //console.log(films);

    afficherFilm();
})
.catch(error => {
    console.log("Erreur :", error);
});


function afficherFilm() {
    const film = films[filmActuel];
    lienFilm.href = "movie.html?id=" + film.imdbID;
    lienFilm.title = "Déplacement vers la page : " + film.Title

    poster.src = film.Poster;
    poster.alt = film.Title;

    title.textContent = film.Title;
    year.textContent = "Année : " + film.Year;
    genre.textContent = "Genre : " + film.Genre;
    plot.textContent = "Synopsis : " + film.Plot;

    note.innerHTML = "<p>Notation d'Internet Movie Database : </p>";

    if (film.Ratings.length == 0 || film.Ratings[0].Source != "Internet Movie Database") {
        note.textContent = "Pas encore de notation"
    }
    else {
        let internetNote = parseFloat(film.Ratings[0].Value.slice(0, -3))
        let compteur = 5

        while (internetNote >= 1){
            if (internetNote >= 2) {
                internetNote -= 2

                const etoile = document.createElement("i")
                etoile.classList.add("fa-solid")
                etoile.classList.add("fa-star")
                note.appendChild(etoile)

                compteur -= 1
            }
            else {
                internetNote -= 1

                const demiEtoile = document.createElement("i")
                demiEtoile.classList.add("fa-solid")
                demiEtoile.classList.add("fa-star-half-stroke")
                note.appendChild(demiEtoile)

                compteur -= 1
            }
        }

        while (compteur > 0) {
            const etoileVide = document.createElement("i")
            etoileVide.classList.add("fa-regular")
            etoileVide.classList.add("fa-star")
            note.appendChild(etoileVide)

            compteur -= 1
        }
    }

}

setInterval(() => {
    filmActuel++;

    if (filmActuel >= films.length) {
        filmActuel =0;
    }

    afficherFilm();
}, 15000);

//pour la fleche next=>:
next.addEventListener("click", () => {
    filmActuel++;

    if (filmActuel >= films.length) {
        filmActuel =0;
    }

    afficherFilm();
});

//pour la fleche précédent<=:
prev.addEventListener("click", () => {
    filmActuel--;

    if (filmActuel < 0) {
        filmActuel = films.length -1;
        
    }

    afficherFilm();
});
//getMovie();


