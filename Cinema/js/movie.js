const params= new URLSearchParams(window.location.search);
const movieId = params.get("id");

const url = `https://www.omdbapi.com/?apikey=${API_KEY}&i=${movieId}&plot=full`;

fetch(url)
    .then(response => response.json())
    .then(data => {

        if (data.Response === "True") {

            //console.log(data)

            document.querySelector("#movie_title").textContent = data.Title;
            document.querySelector("#movie_year").textContent = data.Year;
            document.querySelector("#movie_genre").textContent = data.Genre;
            document.querySelector("#movie_duration").textContent = data.Runtime;
            const note = document.querySelector("#movie_rating")
            document.querySelector("#movie_description").textContent = data.Plot;
            document.querySelector("#movie_director").textContent = data.Director;
            document.querySelector("#movie_actors").textContent = data.Actors;

            if (data.Poster == "N/A") {
                const pasPoster = document.createElement("p");
                pasPoster.textContent = "Affiche Inexistante"
                document.querySelector(".movie_poster").appendChild(pasPoster);
            }
            else {
                const poster = document.createElement("img");
                poster.src = data.Poster;
                poster.alt = data.Title;
                document.querySelector(".movie_poster").appendChild(poster);
            }


            if (data.Ratings.length == 0 || data.Ratings[0].Source != "Internet Movie Database") {
                note.textContent = "Pas encore de notation"
            }
            else {
                let internetNote = parseFloat(data.Ratings[0].Value.slice(0, -3))
                console.log(data.Ratings)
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



        } else{
            document.querySelector("main").textContent = "Film introuvable!";
        }
    })

    .catch(error => {
        console.error("Erreur :", error);
    });