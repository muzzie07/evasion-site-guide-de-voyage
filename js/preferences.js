document.addEventListener("DOMContentLoaded", function () {
    const form = document.forms["formPreferences"];
    const sectionFormulaire = document.getElementById("sectionFormulaire");
    const confirmation = document.getElementById("confirmation");

    let top3 = [];
    let reponses = {};

    function radioChoisi(groupe) {
        for (let i = 0; i < groupe.length; i++) {
            if (groupe[i].checked) {
                return groupe[i].value;
            }
        }
        return "";
    }

    function marquer(idChamp, message) {
        const champ = document.getElementById(idChamp);
        const texte = champ.querySelector(".message-erreur");
        if (message === "") {
            champ.classList.remove("erreur");
            champ.classList.add("valide");
            texte.textContent = "";
            return true;
        }
        champ.classList.remove("valide");
        champ.classList.add("erreur");
        texte.textContent = message;
        return false;
    }

    function verifier() {
        let ok = true;

        const prenom = form.prenom.value;
        if (!marquer("champPrenom", prenom.length < 2 ? "Entrez votre prénom (2 lettres minimum)." : "")) {
            ok = false;
        }

        const email = form.email.value;
        const arobase = email.indexOf("@");
        const emailOk = arobase > 0 && email.indexOf(".", arobase) > arobase + 1 && !email.endsWith(".");
        if (!marquer("champEmail", emailOk ? "" : "Entrez un email valide, par exemple nom@gmail.com.")) {
            ok = false;
        }

        if (!marquer("champBudget", form.budget.selectedIndex === 0 ? "Choisissez un budget." : "")) {
            ok = false;
        }

        if (!marquer("champClimat", radioChoisi(form.climat) === "" ? "Choisissez un climat." : "")) {
            ok = false;
        }
        if (!marquer("champZone", radioChoisi(form.zone) === "" ? "Choisissez où partir." : "")) {
            ok = false;
        }
        if (!marquer("champCompagnie", radioChoisi(form.compagnie) === "" ? "Dites-nous avec qui vous partez." : "")) {
            ok = false;
        }

        const cochees = document.querySelectorAll("input[name='styles']:checked");
        if (!marquer("champStyles", cochees.length === 0 ? "Cochez au moins une envie." : "")) {
            ok = false;
        }

        const duree = Number(form.duree.value);
        const dureeOk = form.duree.value !== "" && duree >= 1 && duree <= 30 && Math.floor(duree) === duree;
        if (!marquer("champDuree", dureeOk ? "" : "Entrez un nombre de jours entre 1 et 30.")) {
            ok = false;
        }

        return ok;
    }

    const niveaux = ["petit", "moyen", "eleve"];
    const bonusCompagnie = {
        solo: ["ville", "culture"],
        couple: ["gastronomie", "plage"],
        famille: ["plage", "nature"],
        amis: ["ville", "desert"]
    };

    function calculerScore(d, r) {
        let score = 0;

        const ecart = Math.abs(niveaux.indexOf(d.budget) - niveaux.indexOf(r.budget));
        if (ecart === 0) {
            score += 3;
        } else if (ecart === 1) {
            score += 1;
        }

        if (r.climat === "tous" || r.climat === d.climat) {
            score += 2;
        }

        r.styles.forEach(function (s) {
            if (d.styles.includes(s)) {
                score += 2;
            }
        });

        if (bonusCompagnie[r.compagnie].some(s => d.styles.includes(s))) {
            score += 1;
        }

        return score;
    }

    function texteEmail() {
        return top3.map(function (t, i) {
            const d = t.destination;
            return (i + 1) + ". " + d.nom + " (" + d.pays + ") - " + t.pourcentage + " % pour vous\n" +
                "   Environ " + (d.prix * reponses.duree) + " DT pour " + reponses.duree + " jours. Meilleure période : " + d.saison + ".\n" +
                "   Hôtels : " + lienBooking(d) + "\n" +
                "   Airbnb : " + lienAirbnb(d) + "\n" +
                "   Vols : " + lienVols(d);
        }).join("\n\n");
    }

    function afficherConfirmation(titre, texte) {
        document.getElementById("titreConfirmation").textContent = titre;
        document.getElementById("texteConfirmation").textContent = texte;
        sectionFormulaire.style.display = "none";
        confirmation.style.display = "block";
    }

    form.onsubmit = function () {
        if (!verifier()) {
            return false;
        }

        const cochees = document.querySelectorAll("input[name='styles']:checked");
        const styles = [];
        cochees.forEach(c => styles.push(c.value));

        reponses = {
            prenom: form.prenom.value,
            email: form.email.value,
            budget: form.budget.value,
            climat: radioChoisi(form.climat),
            styles: styles,
            duree: Number(form.duree.value),
            zone: radioChoisi(form.zone),
            compagnie: radioChoisi(form.compagnie)
        };

        const max = 3 + 2 + 2 * styles.length + 1;
        top3 = destinations
            .filter(d => reponses.zone === "tous" || (reponses.zone === "tunisie") === d.tunisie)
            .map(d => ({ destination: d, score: calculerScore(d, reponses) }))
            .sort((a, b) => b.score - a.score || b.destination.note - a.destination.note)
            .slice(0, 3);
        top3.forEach(t => t.pourcentage = Math.round(t.score / max * 100));

        envoyerEmail();
        return false;
    };

    form.onreset = function () {
        const champs = document.querySelectorAll(".formulaire .champ");
        champs.forEach(function (c) {
            c.classList.remove("erreur");
            c.classList.remove("valide");
            c.querySelector(".message-erreur").textContent = "";
        });
    };

    document.getElementById("btnRecommencer").addEventListener("click", function () {
        confirmation.style.display = "none";
        sectionFormulaire.style.display = "block";
    });

    function envoyerEmail() {
        if (typeof emailjs === "undefined") {
            afficherConfirmation("Oups, l'email n'est pas parti", "Impossible de joindre le service d'email. Vérifiez votre connexion internet, puis réessayez.");
            return;
        }
        if (EMAILJS_SERVICE_ID.startsWith("VOTRE")) {
            afficherConfirmation("Oups, l'email n'est pas parti", "L'envoi d'email n'est pas encore configuré (voir js/config-email.js).");
            return;
        }

        afficherConfirmation("Envoi en cours...", "Nous préparons vos destinations, " + reponses.prenom + ".");
        emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
            prenom: reponses.prenom,
            email: reponses.email,
            destinations: texteEmail()
        }).then(function () {
            afficherConfirmation("Vérifiez votre boîte mail !",
                reponses.prenom + ", vos 3 destinations idéales et les liens pour réserver viennent d'être envoyés à " + reponses.email + ". Pensez à regarder dans les spams.");
        }, function (erreur) {
            afficherConfirmation("Oups, l'email n'est pas parti", "Réponse du service d'email : " + erreur.status + " - " + erreur.text);
        });
    }
});
