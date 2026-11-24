const boutonTheme = document.getElementById("bouton-theme");
const iconMode = document.getElementById("iconMode");

if (sessionStorage.getItem("theme") == "dark") {
    document.body.classList.add("dark-theme");
}

boutonTheme.addEventListener("click", function () {
    document.body.classList.toggle("dark-theme");
    iconMode.classList.toggle("fa-moon")
    iconMode.classList.toggle("fa-sun")
    if (document.body.classList == "dark-theme") {
        sessionStorage.setItem("theme", "dark")
    }
    else
        sessionStorage.setItem("theme", "light")
});