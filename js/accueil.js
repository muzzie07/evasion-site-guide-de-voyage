const diapos = [
    { image: "images/slide-sahara.webp", legende: "Le Sahara, Douz", alt: "Dromadaires dans les dunes de Douz au coucher du soleil" },
    { image: "images/slide-carthage.jpg", legende: "Les thermes d'Antonin, Carthage", alt: "Ruines des thermes d'Antonin à Carthage" },
    { image: "images/slide-eljem.jpg", legende: "L'amphithéâtre, El Jem", alt: "L'amphithéâtre romain d'El Jem" }
];

document.addEventListener("DOMContentLoaded", function () {
    const maintenant = new Date();

    const heure = maintenant.getHours();
    let salutation;
    if (heure >= 5 && heure < 12) {
        salutation = "Bonjour";
    } else if (heure >= 12 && heure < 18) {
        salutation = "Bon après-midi";
    } else if (heure >= 18 && heure < 22) {
        salutation = "Bonsoir";
    } else {
        salutation = "Bonne nuit";
    }
    document.getElementById("salutation").textContent = salutation + ", voyageur !";

    const image = document.getElementById("diapoImage");
    const legende = document.getElementById("diapoLegende");
    let numero = 0;

    function afficherDiapo() {
        image.setAttribute("src", diapos[numero].image);
        image.setAttribute("alt", diapos[numero].alt);
        legende.textContent = diapos[numero].legende;
    }

    document.getElementById("diapoSuiv").addEventListener("click", function () {
        numero++;
        if (numero >= diapos.length) {
            numero = 0;
        }
        afficherDiapo();
    });

    document.getElementById("diapoPrec").addEventListener("click", function () {
        numero--;
        if (numero < 0) {
            numero = diapos.length - 1;
        }
        afficherDiapo();
    });

    document.addEventListener("keydown", function (e) {
        if (e.keyCode === 39) {
            document.getElementById("diapoSuiv").click();
        } else if (e.keyCode === 37) {
            document.getElementById("diapoPrec").click();
        }
    });

    const hasard = Math.floor(Math.random() * destinations.length);
    const jour = destinations[hasard];
    document.getElementById("destinationJour").textContent = jour.nom + ", " + jour.pays;

    const lienJour = document.getElementById("lienJour");
    lienJour.setAttribute("href", "destination.html?id=" + jour.id);
    lienJour.textContent = "Découvrir " + jour.nom;

    const annee = maintenant.getFullYear();
    const debutEte = new Date(annee, 5, 21);
    const finEte = new Date(annee, 8, 23);
    const unJour = 1000 * 60 * 60 * 24;
    let message;

    if (maintenant >= debutEte && maintenant < finEte) {
        message = "C'est l'été ! Le moment idéal pour partir à " + jour.nom + ".";
    } else {
        let prochainEte = debutEte;
        if (maintenant >= finEte) {
            prochainEte = new Date(annee + 1, 5, 21);
        }
        const jours = Math.ceil((prochainEte - maintenant) / unJour);
        message = "Plus que " + jours + " jours avant l'été : c'est le moment de préparer votre voyage à " + jour.nom + " !";
    }
    document.getElementById("compteRebours").textContent = message;
});
