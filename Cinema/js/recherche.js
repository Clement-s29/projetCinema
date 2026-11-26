const recherche = document.getElementById("recherche_input");
const date = document.getElementById("rechercheDate");
const tableau = document.getElementById("tableauFilms");

const API_KEY = "8b2d5eb6";
const url = `https://www.omdbapi.com/?apikey=${API_KEY}&`;



// Fonction pour créer le lien du film
function creerLienFilm(film) {
    const lien = document.createElement("a");

    lien.classList.add("lien_recherche")

    lien.href = `movie.html?id=${film.imdbID}`;
    lien.title = "Déplacement vers la page : " + film.Title

    return lien;
}


function rechercheFilm() {

    // Recherche
    let urlRecherche = url + "s=" + recherche.value;

    // Recherche par date
    if (date != null && date.value != "") {
        urlRecherche += "&y=" + date.value;
    }

    //console.log(urlRecherche)

    fetch(urlRecherche)
        .then(response => response.json())
        .then(data => {

            if (data.Response === "True") {

                //console.log(data);

                tableau.innerHTML = "";

                data.Search.forEach(function (film) {

                    if (film.Type == "movie") {

                        const ligne = document.createElement("tr");

                        const titre = document.createElement("td");
                        const annee = document.createElement("td");
                        const affiche = document.createElement("td");

                        titre.textContent = film.Title;
                        annee.textContent = film.Year;

                        const lien = creerLienFilm(film);

                        if (film.Poster == "N/A") {
                            const pasImage = document.createElement("p");
                            pasImage.textContent = "Affiche Inexistante"
                            lien.appendChild(pasImage);
                        }
                        else {
                            const image = document.createElement("img");
                            image.src = film.Poster;
                            image.alt = film.Title;
                            image.classList.add("affiche_recherche");
                            lien.appendChild(image);
                        }

                        affiche.appendChild(lien);

                        ligne.appendChild(titre);
                        ligne.appendChild(annee);
                        ligne.appendChild(affiche);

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
date.addEventListener("input", _.debounce(rechercheFilm, 300));
