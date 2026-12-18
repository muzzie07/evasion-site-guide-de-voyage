document.addEventListener("DOMContentLoaded", function () {
    let page = location.href.split("/").pop().split("?")[0].split("#")[0];
    if (page === "") {
        page = "index.html";
    }
    if (page === "destination.html") {
        page = "destinations.html";
    }

    const liens = document.querySelectorAll("nav a");
    liens.forEach(function (lien) {
        if (lien.getAttribute("href") === page) {
            lien.classList.add("actif");
        }
    });

    const btnSombre = document.getElementById("btnSombre");

    function lienAvecMode(href, sombre) {
        const morceaux = href.split("#");
        let adresse = morceaux[0].split("?sombre=1").join("").split("&sombre=1").join("");
        if (sombre) {
            adresse = adresse + (adresse.includes("?") ? "&" : "?") + "sombre=1";
        }
        return morceaux.length > 1 ? adresse + "#" + morceaux[1] : adresse;
    }

    function mettreAJourLiens() {
        const sombre = document.body.classList.contains("sombre");
        document.querySelectorAll("a").forEach(function (a) {
            const href = a.getAttribute("href");
            if (href && href.includes(".html") && !href.startsWith("http")) {
                a.setAttribute("href", lienAvecMode(href, sombre));
            }
        });
    }

    function appliquerMode(sombre) {
        if (sombre) {
            document.body.classList.add("sombre");
            btnSombre.textContent = "☀️";
            btnSombre.setAttribute("title", "Mode clair");
        } else {
            document.body.classList.remove("sombre");
            btnSombre.textContent = "🌙";
            btnSombre.setAttribute("title", "Mode sombre");
        }
        mettreAJourLiens();
    }

    btnSombre.addEventListener("click", function () {
        appliquerMode(!document.body.classList.contains("sombre"));
    });

    if (location.href.includes("sombre=1")) {
        appliquerMode(true);
    }

    window.addEventListener("load", mettreAJourLiens);

    document.getElementById("annee").textContent = new Date().getFullYear();
});
