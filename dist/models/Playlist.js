"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Playlist = void 0;
class Playlist {
    constructor(nom) {
        this.titres = [];
        this.nom = nom;
    }
    ajouter(chanson) {
        this.titres.push(chanson);
    }
    retirer(index) {
        if (index < 0 || index >= this.titres.length)
            return;
        this.titres.splice(index, 1);
    }
    obtenirDureeTotale() {
        return this.titres.reduce((total, c) => total + c.duree, 0);
    }
    jouerAleatoire() {
        if (this.titres.length === 0) {
            console.log("Playlist vide.");
            return;
        }
        const i = Math.floor(Math.random() * this.titres.length);
        const c = this.titres[i];
        if (!c) {
            console.log("Impossible de jouer un titre (index invalide).");
            return;
        }
        console.log(`Lecture aléatoire: ${c.titre} - ${c.artiste}`);
    }
    filtrerParStyle(style) {
        return this.titres.filter((c) => c.style === style);
    }
    lister() {
        return this.titres;
    }
}
exports.Playlist = Playlist;
//# sourceMappingURL=Playlist.js.map