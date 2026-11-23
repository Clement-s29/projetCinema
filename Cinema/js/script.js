const tendance = ["Hunger-Games:-sunrise-on-the-reaping", "godzilla-minus-zero", "Jupiter&y=2026", "spider-man:brand-new-day", "the-odyssey", "project-hail-mary"]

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
