
const liste = document.getElementById("liste");

const accueil = document.getElementById("accueil");
const livres = document.getElementById("livres");

fetch("films.json")
    .then(function (reponse) {
        return reponse.json();
    })
    .then(function (films) {

        function afficherFilms(tableauDeFilms) {

            liste.innerHTML = "";

            tableauDeFilms.forEach(function (film) {

                const carte = document.createElement("div");
                carte.className = "col-md-4 mb-3";

                carte.innerHTML = `
                    <div class="card h-100">
                        <div class="card-body">
                            <h5 class="card-title">${film.titre}</h5>
                            <p class="card-text">Année : ${film.annee}</p>
                            <p class="card-text">Genre : ${film.genre}</p>
                            <p class="card-text">Durée : ${film.duree} minutes</p>
                            <p class="card-text">Note : ${film.note}/5</p>
                        </div>
                    </div>
                `;

                liste.appendChild(carte);

            });

        }

        afficherFilms(films);

        const titres = films.map(function (film) {
            return film.titre;
        });

        console.log(titres);

        const recents = films.filter(function (film) {
            return film.annee > 2000;
        });

        console.log(recents.length);

        document.getElementById("btn-tous").addEventListener("click", function () {
            afficherFilms(films);
        });

        document.getElementById("btn-recents").addEventListener("click", function () {
            afficherFilms(recents);
        });

        document.getElementById("btn-recents2").addEventListener("click", function () {

            const recents2 = films.filter(function (film) {
                return film.annee > 2001;
            });

            afficherFilms(recents2);

        });

        document.getElementById("btn-accueil").addEventListener("click", function () {
            accueil.style.display = "block";
            livres.style.display = "none";
        });

        document.getElementById("btn-livres").addEventListener("click", function () {
            accueil.style.display = "none";
            livres.style.display = "block";
        });

        document.getElementById("btn-demande").addEventListener("click", function () {
            window.location.href = "demande.html";
        });

        new Chart(document.getElementById("graphiqueVentes"), {

            type: "bar",

            data: {
                labels: ["Jan", "Fev", "Mar", "Avr", "Mai", "Juin", "Juil"],

                datasets: [{
                    label: "Ventes",
                    data: [60, 35, 20, 75, 15, 45, 30]
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    tooltip: {
                        enabled: true
                    }
                }
            }

        });

        const categories = {};

        films.forEach(function (film) {

            if (categories[film.genre] == undefined) {
                categories[film.genre] = 1;
            } else {
                categories[film.genre]++;
            }

        });

        console.log(categories);

        document.getElementById("totalFilms").textContent =
            films.length + " films disponibles";

        new Chart(document.getElementById("graphiqueCategories"), {

            type: "line",

            data: {
                labels: Object.keys(categories),

                datasets: [{
                    label: "Nombre de films",
                    data: Object.values(categories),
                    tension: 0.3
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    tooltip: {
                        enabled: true
                    }
                }
            }

        });
        
    });


