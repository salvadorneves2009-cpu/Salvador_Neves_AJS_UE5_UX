// Activite 4

function afficherLivres(tableauDeLivres) {
    const liste = document.getElementById("image-gallery");
    liste.innerHTML = "";
    tableauDeLivres.forEach(function (livre) {
        const carte = document.createElement("div");
        carte.className = "col-md-4 mb-3";
        carte.innerHTML = `
                    <div class="card">
                        <div class="card-body">
                            <h5 class="card-title">${livre.titre}</h5>
                            <p class="card-text">Auteur : ${livre.auteur}</p>
                            <p class="card-text">Année : ${livre.annee}</p>
                            <p class="card-text"><small class="text-muted">Genre : ${livre.genre}</small></p>
                        </div>
                    </div>`;
        liste.appendChild(carte);
    });
}

fetch("livres.json")
    .then(function (reponse) {
        return reponse.json();
    })
    .then(function (livres) {

        afficherLivres(livres);

        const btnFiltre = document.getElementById("btn-filtre");
        btnFiltre.addEventListener("click", function () {
            const livresRoman = livres.filter(function (livre) {
                return livre.genre === "Roman";
            });
            afficherLivres(livresRoman);
        });
    });


const zone = document.getElementById("graphique");
new Chart(zone, {
    type: "bar",
    data: {
        labels: ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"],
        datasets: [{
            label: "Visiteurs du site",
            data: [12, 19, 7, 15, 10],
        }],
    },
});