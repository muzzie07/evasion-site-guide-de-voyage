const MOIS = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"];

function creerMeteo(temperatures) {
    return temperatures.map((t, i) => ({ mois: MOIS[i], temp: t }));
}

const destinations = [
    {
        id: "djerba",
        nom: "Djerba",
        pays: "Tunisie",
        continent: "Afrique",
        tunisie: true,
        prix: 180,
        note: 4.7,
        saison: "Mai à octobre",
        image: "images/djerba.jpg",
        description: "L'île du sud tunisien, connue pour ses plages de sable fin, ses villages blancs, son marché de Houmt Souk et la synagogue de la Ghriba. Idéale pour se reposer au soleil en famille ou en couple.",
        activites: ["Baignade sur la plage de Sidi Mahrez", "Balade au souk de Houmt Souk", "Visite de la synagogue de la Ghriba", "Street art de Djerbahood à Erriadh", "Sortie en bateau vers l'île aux flamants"],
        meteo: creerMeteo([16, 17, 19, 22, 25, 29, 32, 33, 30, 27, 22, 18]),
        styles: ["plage", "culture", "gastronomie"],
        climat: "chaud",
        budget: "moyen",
        bourdain: false
    },
    {
        id: "sidibousaid",
        nom: "Sidi Bou Saïd",
        pays: "Tunisie",
        continent: "Afrique",
        tunisie: true,
        prix: 150,
        note: 4.8,
        saison: "Avril à octobre",
        image: "images/sidibousaid.jpg",
        description: "Le village bleu et blanc perché au-dessus du golfe de Tunis. Ruelles pavées, portes bleues, bougainvilliers et cafés avec vue sur la mer, à quelques minutes de Carthage.",
        activites: ["Thé à la menthe au Café des Délices", "Visite de la maison Dar El Annabi", "Ruines de Carthage toutes proches", "Coucher de soleil sur le port de plaisance", "Galeries d'art et artisans"],
        meteo: creerMeteo([15, 16, 18, 21, 24, 29, 32, 33, 29, 25, 20, 16]),
        styles: ["culture", "plage", "gastronomie"],
        climat: "doux",
        budget: "moyen",
        bourdain: false
    },
    {
        id: "tozeur",
        nom: "Tozeur",
        pays: "Tunisie",
        continent: "Afrique",
        tunisie: true,
        prix: 140,
        note: 4.6,
        saison: "Octobre à avril",
        image: "images/tozeur.jpg",
        description: "La porte du Sahara : une palmeraie immense, une vieille ville en briques ocres, les oasis de montagne de Chebika et Tamerza, et les décors de cinéma au milieu des dunes.",
        activites: ["Balade dans la palmeraie en calèche", "Oasis de montagne de Chebika et Tamerza", "Traversée du Chott el-Jérid", "Décors de cinéma d'Ong Jemel", "Nuit sous la tente dans le désert"],
        meteo: creerMeteo([16, 18, 22, 26, 31, 36, 40, 39, 34, 28, 22, 17]),
        styles: ["desert", "nature", "culture"],
        climat: "chaud",
        budget: "petit",
        bourdain: false
    },
    {
        id: "tabarka",
        nom: "Tabarka",
        pays: "Tunisie",
        continent: "Afrique",
        tunisie: true,
        prix: 120,
        note: 4.4,
        saison: "Juin à septembre",
        image: "images/tabarka.jpg",
        description: "Sur la côte nord, entre mer et forêt de chênes-lièges. Tabarka est réputée pour ses fonds marins, son fort génois, ses aiguilles rocheuses et son festival de jazz.",
        activites: ["Plongée dans les fonds coralliens", "Visite du fort génois", "Randonnée dans la forêt d'Aïn Draham", "Les Aiguilles au coucher du soleil", "Festival de jazz en été"],
        meteo: creerMeteo([14, 15, 17, 20, 23, 27, 30, 31, 28, 24, 19, 15]),
        styles: ["plage", "nature"],
        climat: "doux",
        budget: "petit",
        bourdain: false
    },
    {
        id: "hammamet",
        nom: "Hammamet",
        pays: "Tunisie",
        continent: "Afrique",
        tunisie: true,
        prix: 160,
        note: 4.5,
        saison: "Mai à octobre",
        image: "images/hammamet.jpg",
        description: "La station balnéaire la plus connue du pays, avec sa médina fortifiée au bord de l'eau, ses longues plages, ses jardins de jasmin et son centre culturel international.",
        activites: ["Tour des remparts de la médina", "Journée à la plage de Yasmine Hammamet", "Visite de Dar Sébastien", "Excursion au cap Bon", "Soirée au festival international d'été"],
        meteo: creerMeteo([16, 17, 19, 22, 26, 30, 33, 33, 30, 26, 21, 17]),
        styles: ["plage", "culture"],
        climat: "chaud",
        budget: "moyen",
        bourdain: false
    },
    {
        id: "kairouan",
        nom: "Kairouan",
        pays: "Tunisie",
        continent: "Afrique",
        tunisie: true,
        prix: 100,
        note: 4.3,
        saison: "Octobre à mai",
        image: "images/kairouan.jpg",
        description: "Ville sainte classée à l'UNESCO, Kairouan abrite la Grande Mosquée, l'une des plus anciennes d'Afrique du Nord. C'est aussi la capitale du tapis et des makrouds.",
        activites: ["Visite de la Grande Mosquée", "Bassins des Aghlabides", "Médina et ateliers de tapis", "Dégustation de makrouds", "Mausolée du Barbier"],
        meteo: creerMeteo([16, 18, 21, 25, 30, 35, 38, 37, 33, 27, 21, 17]),
        styles: ["culture", "gastronomie"],
        climat: "chaud",
        budget: "petit",
        bourdain: false
    },

    {
        id: "paris",
        nom: "Paris",
        pays: "France",
        continent: "Europe",
        tunisie: false,
        prix: 520,
        note: 4.7,
        saison: "Avril à juin, septembre",
        image: "images/paris.jpg",
        description: "La ville lumière : la tour Eiffel, le Louvre, les quais de Seine, les cafés de Montmartre et une gastronomie célèbre dans le monde entier.",
        activites: ["Montée à la tour Eiffel", "Musée du Louvre", "Croisière sur la Seine", "Quartier de Montmartre", "Pâtisseries et marchés"],
        meteo: creerMeteo([7, 8, 12, 16, 20, 23, 25, 25, 21, 16, 11, 8]),
        styles: ["ville", "culture", "gastronomie"],
        climat: "frais",
        budget: "eleve",
        bourdain: false
    },
    {
        id: "istanbul",
        nom: "Istanbul",
        pays: "Turquie",
        continent: "Europe",
        tunisie: false,
        prix: 300,
        note: 4.8,
        saison: "Avril à juin, septembre à octobre",
        image: "images/istanbul.jpg",
        description: "À cheval entre l'Europe et l'Asie, Istanbul mélange mosquées, palais ottomans, bazars et quartiers modernes au bord du Bosphore.",
        activites: ["Sainte-Sophie et la Mosquée bleue", "Grand Bazar et bazar aux épices", "Croisière sur le Bosphore", "Palais de Topkapı", "Street food à Kadıköy"],
        meteo: creerMeteo([9, 10, 12, 17, 22, 27, 29, 29, 25, 20, 15, 11]),
        styles: ["ville", "culture", "gastronomie"],
        climat: "doux",
        budget: "moyen",
        bourdain: false
    },
    {
        id: "marrakech",
        nom: "Marrakech",
        pays: "Maroc",
        continent: "Afrique",
        tunisie: false,
        prix: 250,
        note: 4.6,
        saison: "Mars à mai, octobre à novembre",
        image: "images/marrakech.jpg",
        description: "La ville rouge : la place Jemaa el-Fna et ses conteurs, les souks, les riads et le jardin Majorelle, avec l'Atlas et le désert à portée de route.",
        activites: ["Soirée sur la place Jemaa el-Fna", "Jardin Majorelle", "Souks de la médina", "Nuit dans un riad", "Excursion dans l'Atlas"],
        meteo: creerMeteo([18, 20, 23, 25, 29, 33, 37, 37, 32, 28, 22, 19]),
        styles: ["culture", "desert", "gastronomie"],
        climat: "chaud",
        budget: "moyen",
        bourdain: false
    },
    {
        id: "rome",
        nom: "Rome",
        pays: "Italie",
        continent: "Europe",
        tunisie: false,
        prix: 450,
        note: 4.7,
        saison: "Avril à juin, septembre à octobre",
        image: "images/rome.jpg",
        description: "La ville éternelle : le Colisée, le Forum romain, le Vatican, les fontaines baroques et les trattorias où l'on mange les meilleures pâtes.",
        activites: ["Visite du Colisée et du Forum", "Musées du Vatican", "Fontaine de Trevi", "Quartier du Trastevere", "Cours de cuisine italienne"],
        meteo: creerMeteo([12, 14, 16, 19, 24, 28, 31, 31, 27, 22, 16, 13]),
        styles: ["ville", "culture", "gastronomie"],
        climat: "doux",
        budget: "eleve",
        bourdain: false
    },
    {
        id: "tokyo",
        nom: "Tokyo",
        pays: "Japon",
        continent: "Asie",
        tunisie: false,
        prix: 600,
        note: 4.9,
        saison: "Mars à mai, octobre à novembre",
        image: "images/tokyo.jpg",
        description: "Une immense ville où temples anciens et gratte-ciel se côtoient : le carrefour de Shibuya, les jardins zen, les cerisiers en fleurs et une cuisine exceptionnelle.",
        activites: ["Carrefour de Shibuya", "Temple Senso-ji à Asakusa", "Marché aux poissons de Tsukiji", "Cerisiers du parc Ueno", "Excursion au mont Fuji"],
        meteo: creerMeteo([10, 10, 14, 19, 23, 26, 30, 31, 27, 22, 17, 12]),
        styles: ["ville", "culture", "gastronomie"],
        climat: "doux",
        budget: "eleve",
        bourdain: false
    },
    {
        id: "barcelone",
        nom: "Barcelone",
        pays: "Espagne",
        continent: "Europe",
        tunisie: false,
        prix: 420,
        note: 4.6,
        saison: "Mai à octobre",
        image: "images/barcelone.jpg",
        description: "Entre mer et montagne, Barcelone séduit avec l'architecture de Gaudí, ses plages urbaines, le quartier gothique et ses bars à tapas.",
        activites: ["Sagrada Família", "Park Güell", "Promenade sur les Ramblas", "Plage de la Barceloneta", "Tapas au marché de la Boqueria"],
        meteo: creerMeteo([14, 15, 17, 19, 22, 26, 29, 29, 26, 22, 17, 14]),
        styles: ["ville", "plage", "culture", "gastronomie"],
        climat: "doux",
        budget: "eleve",
        bourdain: false
    }
];

function trouverDestination(id) {
    return destinations.filter(d => d.id === id)[0];
}

function sansEspaces(texte, remplacement) {
    return texte.split(" ").join(remplacement);
}

function lienBooking(d) {
    return "https://www.booking.com/searchresults.html?ss=" + sansEspaces(d.nom + " " + d.pays, "+");
}

function lienAirbnb(d) {
    return "https://www.airbnb.fr/s/" + sansEspaces(d.nom, "-") + "--" + d.pays + "/homes";
}

function lienVols(d) {
    return "https://www.google.com/travel/flights?q=" + sansEspaces("vols vers " + d.nom, "+");
}
