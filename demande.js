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
        message.style.color = "red";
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