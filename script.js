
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


// JS pour Demande 
const form = document.getElementById("form-demande");
const message = document.getElementById("message");

const derniereDemande = localStorage.getItem("derniereDemande");
if (derniereDemande !== null) {
    const data = JSON.parse(derniereDemande);
    message.innerHTML = "Dernière demande enregistrée : " + data.titre + " (" + data.categorie + ")";
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = new FormData(form);
    const titre = formData.get("titre").trim();
    const annee = Number(formData.get("annee"));
    const categorie = formData.get("categorie");
    const budget = Number(formData.get("budget"));

    const erreurs = [];

    if (titre.length < 2) {
        erreurs.push("Le titre doit contenir au moins 2 caractères.");
    }

    if (!annee || annee < 1900 || annee > 2027) {
        erreurs.push("L'année doit être comprise entre 1900 et 2027.");
    }

    if (categorie === "") {
        erreurs.push("Veuillez choisir une catégorie.");
    }

    if (!budget || budget < 1) {
        erreurs.push("Le budget doit être d'au moins 1 CHF.");
    }

    if (erreurs.length > 0) {
        sessionStorage.setItem("brouillonTitre", titre);
        let texteErreur = "";
        for (let i = 0; i < erreurs.length; i++) {
            texteErreur = texteErreur + erreurs[i] + "<br>";
        }
        message.innerHTML = texteErreur;
        return;
    }

    const demande = {
        titre: titre,
        annee: annee,
        categorie: categorie,
        budget: budget
    };

    localStorage.setItem("derniereDemande", JSON.stringify(demande));
    sessionStorage.removeItem("brouillonTitre");

    message.innerHTML = "Demande enregistrée : " + demande.titre + " (" + demande.categorie + ", " + demande.annee + ", " + demande.budget + " CHF)";
});