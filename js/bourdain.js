const dates = [
    { annee: "1956", texte: "Naissance à New York, le 25 juin." },
    { annee: "1978", texte: "Diplômé de l'Institut culinaire d'Amérique." },
    { annee: "1998", texte: "Chef de la brasserie Les Halles à New York." },
    { annee: "2000", texte: "Kitchen Confidential, best-seller du New York Times." },
    { annee: "2002", texte: "A Cook's Tour : son premier tour du monde à la télévision." },
    { annee: "2005", texte: "No Reservations, pendant huit ans." },
    { annee: "2013", texte: "Parts Unknown sur CNN, jusqu'en 2018." },
    { annee: "2018", texte: "Il nous quitte le 8 juin, en France." }
];

const souvenirs = [
    { image: "images/souvenir-1.jpg", texte: "Anthony Bourdain assis face aux dunes" },
    { image: "images/souvenir-2.jpg", texte: "Bourdain partageant un repas avec ses hôtes" },
    { image: "images/souvenir-3.jpg", texte: "Bourdain goûtant un plat péruvien" },
    { image: "images/souvenir-4.jpg", texte: "Bourdain trinquant entre amis en plein air" },
    { image: "images/souvenir-5.jpg", texte: "Bourdain dans le désert" },
    { image: "images/souvenir-6.jpg", texte: "Bourdain regardant la mer" },
    { image: "images/souvenir-7.jpg", texte: "Bourdain chez un fromager" },
    { image: "images/souvenir-8.jpg", texte: "Bourdain à table devant les montagnes enneigées" }
];

document.addEventListener("DOMContentLoaded", function () {
    const frise = document.getElementById("frise");
    dates.forEach(function (d) {
        const li = document.createElement("li");
        const annee = document.createElement("strong");
        annee.textContent = d.annee;
        li.appendChild(annee);
        li.appendChild(document.createTextNode(d.texte));
        frise.appendChild(li);
    });

    const mur = document.getElementById("murPhotos");
    const agrandi = document.getElementById("agrandi");
    const agrandiImage = document.getElementById("agrandiImage");

    souvenirs.forEach(function (s) {
        const cadre = document.createElement("figure");
        cadre.className = "souvenir";

        const img = document.createElement("img");
        img.setAttribute("src", s.image);
        img.setAttribute("alt", s.texte);
        cadre.appendChild(img);

        cadre.addEventListener("click", function () {
            agrandiImage.setAttribute("src", s.image);
            agrandiImage.setAttribute("alt", s.texte);
            agrandi.classList.add("visible");
        });

        mur.appendChild(cadre);
    });

    agrandi.addEventListener("click", function () {
        agrandi.classList.remove("visible");
    });

    document.addEventListener("keydown", function (e) {
        if (e.keyCode === 27) {
            agrandi.classList.remove("visible");
        }
    });
});
