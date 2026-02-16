"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rechercherTitres = rechercherTitres;
const Types_1 = require("../models/Types");
function attendre(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
async function rechercherTitres(requete) {
    console.log("Recherche en cours sur le serveur...");
    if (requete.trim() === "") {
        throw new Error("Recherche vide interdite");
    }
    await attendre(2000);
    const base = [
        { titre: "One More Time", artiste: "Daft Punk", duree: 320, style: Types_1.StyleMusical.ELECTRO },
        { titre: "OGet lucky", artiste: "Daft Punk", duree: 120, style: Types_1.StyleMusical.ELECTRO },
        { titre: "Harder, Better, Faster, Stronger", artiste: "Daft Punk", duree: 224, style: Types_1.StyleMusical.ELECTRO },
        { titre: "Starboy", artiste: "the weeknd", duree: 369, style: Types_1.StyleMusical.POP },
        { titre: "Lose Yourself", artiste: "Eminem", duree: 326, style: Types_1.StyleMusical.HIPHOP },
        { titre: "Back In Black", artiste: "AC/DC", duree: 255, style: Types_1.StyleMusical.ROCK },
    ];
    const q = requete.toLowerCase();
    const resultat = base.filter((c) => c.artiste.toLowerCase().includes(q) || c.titre.toLowerCase().includes(q));
    if (resultat.length === 0) {
        return base.slice(0, 3);
    }
    return resultat.slice(0, 3);
}
//# sourceMappingURL=MusicAPI.js.map