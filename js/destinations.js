document.addEventListener("DOMContentLoaded", function () {
    const grilleTunisie = document.getElementById("grilleTunisie");
    const grilleMonde = document.getElementById("grilleMonde");
    const sectionTunisie = document.getElementById("tunisie");
    const sectionMonde = document.getElementById("monde");
    const recherche = document.getElementById("recherche");
    const aucunResultat = document.getElementById("aucunResultat");

    function creerCarte(d) {
        const carte = document.createElement("div");
        carte.className = "carte";

        const img = document.createElement("img");
        img.setAttribute("src", d.image);
        img.setAttribute("alt", d.nom);
        carte.appendChild(img);

        const corps = document.createElement("div");
        corps.className = "carte-corps";

        const meta = document.createElement("p");
        meta.className = "carte-meta";
        meta.textContent = d.pays + " · " + d.continent;
        corps.appendChild(meta);

        const titre = document.createElement("h3");
        titre.textContent = d.nom;
        corps.appendChild(titre);

        const texte = document.createElement("p");
        texte.textContent = d.description.substring(0, 110) + "...";
        corps.appendChild(texte);

        const infos = document.createElement("div");
        infos.className = "carte-infos";
        infos.innerHTML = "<span>" + d.prix + " DT / jour</span><span>★ " + d.note + "</span>";
        corps.appendChild(infos);

        const lien = document.createElement("a");
        lien.className = "btn";
        lien.setAttribute("href", "destination.html?id=" + d.id);
        lien.textContent = "Découvrir";
        corps.appendChild(lien);

        carte.appendChild(corps);
        return carte;
    }

    const cartes = [];

    destinations.forEach(function (d) {
        const carte = creerCarte(d);
        cartes.push({ destination: d, element: carte });
        if (d.tunisie) {
            grilleTunisie.appendChild(carte);
        } else {
            grilleMonde.appendChild(carte);
        }
    });

    recherche.addEventListener("keyup", function () {
        const texte = recherche.value.toLowerCase();
        let nbTunisie = 0;
        let nbMonde = 0;

        cartes.forEach(function (c) {
            const d = c.destination;
            const trouve = d.nom.toLowerCase().includes(texte) || d.pays.toLowerCase().includes(texte);
            c.element.style.display = trouve ? "block" : "none";
            if (trouve && d.tunisie) {
                nbTunisie++;
            } else if (trouve) {
                nbMonde++;
            }
        });

        sectionTunisie.style.display = nbTunisie > 0 ? "block" : "none";
        sectionMonde.style.display = nbMonde > 0 ? "block" : "none";
        aucunResultat.style.display = nbTunisie + nbMonde === 0 ? "block" : "none";
    });
});
