document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("btnRetour").addEventListener("click", function () {
        history.back();
    });

    const morceau = location.href.split("?id=")[1];
    const id = morceau ? morceau.split("&")[0].split("#")[0] : undefined;
    const d = trouverDestination(id);

    if (d === undefined) {
        document.getElementById("fiche").style.display = "none";
        document.getElementById("introuvable").style.display = "block";
        document.getElementById("ficheNom").textContent = "Oups !";
        document.title = "Destination introuvable - Évasion";
        return;
    }

    document.title = d.nom + " - Évasion";
    document.getElementById("bandeau").style.backgroundImage =
        "linear-gradient(to right, rgba(29, 39, 49, 0.85), rgba(29, 39, 49, 0.1)), url(" + d.image + ")";
    document.getElementById("fichePays").textContent = d.pays + " · " + d.continent;
    document.getElementById("ficheNom").textContent = d.nom;
    document.getElementById("ficheSaison").textContent = "Meilleure période : " + d.saison;

    document.getElementById("ficheTitre").textContent = "Pourquoi partir à " + d.nom + " ?";
    document.getElementById("ficheDescription").textContent = d.description;

    const liste = document.getElementById("ficheActivites");
    d.activites.forEach(function (a) {
        const li = document.createElement("li");
        li.appendChild(document.createTextNode(a));
        liste.appendChild(li);
    });

    const climats = { chaud: "Chaud", doux: "Doux", frais: "Frais" };
    const budgets = { petit: "Petit budget", moyen: "Budget moyen", eleve: "Budget élevé" };
    const nomsStyles = { plage: "plage", desert: "désert", culture: "culture", ville: "ville", gastronomie: "gastronomie", nature: "nature" };

    document.getElementById("infoPrix").textContent = d.prix + " DT / jour";
    document.getElementById("infoNote").textContent = "★ " + d.note + " / 5";
    document.getElementById("infoClimat").textContent = climats[d.climat];
    document.getElementById("infoBudget").textContent = budgets[d.budget];
    document.getElementById("infoStyles").textContent = d.styles.map(s => nomsStyles[s]).join(", ");

    document.getElementById("lienBooking").setAttribute("href", lienBooking(d));
    document.getElementById("lienAirbnb").setAttribute("href", lienAirbnb(d));
    document.getElementById("lienVols").setAttribute("href", lienVols(d));

    const table = document.getElementById("tableMeteo");
    const max = d.meteo.reduce((m, x) => (x.temp > m ? x.temp : m), d.meteo[0].temp);

    d.meteo.forEach(function (m) {
        const ligne = table.insertRow(-1);
        ligne.insertCell(0).textContent = m.mois;
        ligne.insertCell(1).textContent = m.temp + " °C";

        let ressenti;
        if (m.temp >= 30) {
            ressenti = "Très chaud";
        } else if (m.temp >= 24) {
            ressenti = "Chaud et agréable";
        } else if (m.temp >= 16) {
            ressenti = "Doux, parfait pour visiter";
        } else {
            ressenti = "Frais, prévoir une veste";
        }
        ligne.insertCell(2).textContent = ressenti;

        if (m.temp === max) {
            ligne.className = "mois-chaud";
        }
    });
});
