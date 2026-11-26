const recherche = document.getElementById("recherche_input");
const date = document.getElementById("rechercheDate");
const tableau = document.getElementById("tableauFilms");

const API_KEY = "8b2d5eb6";
const url = `https://www.omdbapi.com/?apikey=${API_KEY}&`;

console.log(recherche);


// Fonction pour créer le lien du film
function creerLienFilm(film) {
    const lien = document.createElement("a");

    lien.href = `movie.html?id=${film.imdbID}`;

    return lien;
}


function rechercheFilm() {

    // Recherche
    let urlRecherche = url + "s=" + recherche.value;

    // Recherche par date
    if (date != null && date.value != "") {
        urlRecherche += "&y=" + date.value;
    }

    fetch(urlRecherche)
        .then(response => response.json())
        .then(data => {

            if (data.Response === "True") {

                console.log(data);

                tableau.innerHTML = "";

                data.Search.forEach(function (film) {

                    if (film.Type == "movie") {

                        const ligne = document.createElement("tr");

                        const titre = document.createElement("td");
                        const annee = document.createElement("td");
                        const affiche = document.createElement("td");

                        // Titre et année
                        titre.textContent = film.Title;
                        annee.textContent = film.Year;

                        // Création du lien
                        const lien = creerLienFilm(film);

                        // Création de l'image
                        const image = document.createElement("img");
                        image.src = film.Poster;
                        image.alt = film.Title;
                        image.classList.add("affiche_recherche");

                        // Ajouter l'image au lien
                        lien.appendChild(image);

                        // Ajouter le lien à la cellule
                        affiche.appendChild(lien);

                        // Ajouter les cellules à la ligne
                        ligne.appendChild(titre);
                        ligne.appendChild(annee);
                        ligne.appendChild(affiche);

                        // Ajouter la ligne au tableau
                        tableau.appendChild(ligne);
                    }
                });

            } else {
                tableau.innerHTML = "";
                console.log(data.Error);
            }

        })
        .catch(error => {
            console.log("Erreur :", error);
        });
}


recherche.addEventListener("input", _.debounce(rechercheFilm, 300));
