
const toggleBtn = document.getElementById("toggleTheme");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});


const links = document.querySelectorAll("a[href^='#']");

links.forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const destino = document.querySelector(this.getAttribute("href"));

        destino.scrollIntoView({
            behavior: "smooth"
        });
    });
});


const form = document.querySelector("form");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Agradeçemos Pela sua Opinião!+- ");

    form.reset();
});