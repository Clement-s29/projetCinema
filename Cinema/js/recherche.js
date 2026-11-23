const recherche = document.getElementById("recherche_input");
const date = document.getElementById("rechercheDate");
const tableau = document.getElementById("tableauFilms");

const API_KEY ="8b2d5eb6";
const url = `https://www.omdbapi.com/?apikey=${API_KEY}&`;


console.log(recherche)

function rechercheFilm() {
    // Recherche
    let urlRecherche = url + "s=" + recherche.value
    console.log(urlRecherche)

    // Recheche par date
    if (date != null)
        url += "&y=" + date

    fetch(urlRecherche)
        .then(response => response.json())
        .then(data => {
            if (data.Response === "True") {
                console.log(data);
                console.log("passé")

                tableau.innerHTML = "";
                
                data.Search.forEach(function (film) {
                    if (film.Type == "movie") {
                        const lien = document.createElement("a");
                        const ligne = document.createElement("tr");
                        lien.appendChild(ligne)
                        lien.setAttribute("src", "")
                        ligne.innerHTML = "<td>" + film.Title + "</td><td>" + film.Year + "</td>" + `<td><img src="${film.Poster}" class="affiche_recherche"></img></td>`;
                        tableau.appendChild(ligne);
                    }
                });

            } else {
            console.log(data.Error);
        }
    
        })
        .catch(error => {
            console.log("Erreur :", error);
        });
};



recherche.addEventListener("input", _.debounce(rechercheFilm, 300));












