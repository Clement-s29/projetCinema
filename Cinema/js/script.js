const API_KEY ="8b2d5eb6";
const url = `https://www.omdbapi.com/?apikey=${API_KEY}&t=Batman`;
fetch(url)
.then(response => response.json())
.then(data => {
    if (data.Response === "True") {
        console.log(data);

        const main = document.querySelector("main");

        const title = document.createElement("h2");
        title.textContent = data.Title;

        const poster = document.createElement("img");
        poster.src = data.Poster;
        poster.alt = data.Title;
        poster.width = 200;

        const year = document.createElement("p");
        year.textContent = "Année : " + data.Year;


        const genre = document.createElement("p");
        genre.textContent = "Genre : " + data.Genre;


        const actors = document.createElement("p");
        actors.textContent = "Acteurs : " + data.Actors;


        const plot = document.createElement("p");
        plot.textContent = "Synopsis : " + data.Plot;

        main.append(title, poster, year, genre, actors, plot);


    } else {
        console.log(data.Error);
    }
    
})
.catch(error => {
    console.log("Erreur :", error);
});

getMovie();