import { StyleMusical, type Chanson } from "../models/Types";

function attendre(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function rechercherTitres(requete: string): Promise<Chanson[]> {
  console.log("Recherche en cours sur le serveur...");

  if (requete.trim() === "") {
    throw new Error("Recherche vide interdite");
  }

  await attendre(2000);

  
  const base: Chanson[] = [
    { titre: "One More Time", artiste: "Daft Punk", duree: 320, style: StyleMusical.ELECTRO },
    {titre: "OGet lucky", artiste: "Daft Punk", duree: 120, style: StyleMusical.ELECTRO },
    { titre: "Harder, Better, Faster, Stronger", artiste: "Daft Punk", duree: 224, style: StyleMusical.ELECTRO },
    { titre: "Starboy", artiste: "the weeknd", duree: 369, style: StyleMusical.POP },
    { titre: "Lose Yourself", artiste: "Eminem", duree: 326, style: StyleMusical.HIPHOP },
    { titre: "Back In Black", artiste: "AC/DC", duree: 255, style: StyleMusical.ROCK },
  ];

  const q = requete.toLowerCase();
  const resultat = base.filter(
    (c) => c.artiste.toLowerCase().includes(q) || c.titre.toLowerCase().includes(q)
  );

 
  if (resultat.length === 0) {
    return base.slice(0, 3);
  }

  return resultat.slice(0, 3);
}
