const API_KEY ="8b2d5eb6";
const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=Batman`;
const main = document.querySelector(".top_film");
fetch(url)
.then(response => response.json())
.then(data => {
    if (data.Response === "True") {
        console.log(data);

        data.Search.forEach(film => {
            
            const card = document.createElement("div");
        
            const title = document.createElement("h2");
            title.textContent = film.Title;

            const poster = document.createElement("img");
            poster.src = film.Poster;

            console.log(film.Title, film.Poster);
            poster.alt = film.Title;
            poster.width = 200;

            const year = document.createElement("p");
            year.textContent = "Année : " + film.Year;


            main.appendChild(title);
            main.appendChild(poster);
            main.appendChild(year);
            main.appendChild(card);
        });

    } else {
        console.log(data.Error);
    }
    
})
.catch(error => {
    console.log("Erreur :", error);
});

//getMovie();