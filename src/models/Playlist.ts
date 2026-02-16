import type { Chanson, StyleMusical } from "./Types";

export class Playlist {
  public nom: string;
  private titres: Chanson[] = [];

  constructor(nom: string) {
    this.nom = nom;
  }

  public ajouter(chanson: Chanson): void {
    this.titres.push(chanson);
  }

  public retirer(index: number): void {
    if (index < 0 || index >= this.titres.length) return;
    this.titres.splice(index, 1);
  }

  public obtenirDureeTotale(): number {
    return this.titres.reduce((total, c) => total + c.duree, 0);
  }

 
public jouerAleatoire(): void {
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



  public filtrerParStyle(style: StyleMusical): Chanson[] {
    return this.titres.filter((c) => c.style === style);
  }

 
  public lister(): ReadonlyArray<Chanson> {
    return this.titres;
  }
}
