"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Playlist_1 = require("./models/Playlist");
const MusicAPI_1 = require("./services/MusicAPI");
function formatDuree(secondes) {
    const m = Math.floor(secondes / 60);
    const s = secondes % 60;
    const ss = s < 10 ? `0${s}` : `${s}`;
    return `${m}m ${ss}s`;
}
async function main() {
    const playlist = new Playlist_1.Playlist("Mes Favoris 2025");
    try {
        const titres = await (0, MusicAPI_1.rechercherTitres)("Daft Punk");
        for (const t of titres) {
            playlist.ajouter(t);
        }
        console.log("Playlist mise à jour !");
    }
    catch (e) {
        console.error("Erreur recherche:", e);
    }
    const duree = playlist.obtenirDureeTotale();
    console.log("Durée totale:", duree, "secondes");
    console.log("Durée totale (lisible):", formatDuree(duree));
    // si recherche vide
    try {
        await (0, MusicAPI_1.rechercherTitres)("");
    }
    catch (e) {
        console.error("Erreur attendue (recherche vide):", e.message);
    }
    //lecture aléatoire
    playlist.jouerAleatoire();
}
main();
//# sourceMappingURL=index.js.map