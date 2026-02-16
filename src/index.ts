import { Playlist } from "./models/Playlist";
import { rechercherTitres } from "./services/MusicAPI";

function formatDuree(secondes: number): string {
  const m = Math.floor(secondes / 60);
  const s = secondes % 60;
  const ss = s < 10 ? `0${s}` : `${s}`;
  return `${m}m ${ss}s`;
}

async function main(): Promise<void> {
  const playlist = new Playlist("Mes Favoris 2025");

  try {
    const titres = await rechercherTitres("Daft Punk");

    for (const t of titres) {
      playlist.ajouter(t);
    }

    console.log("Playlist mise à jour !");
  } catch (e) {
    console.error("Erreur recherche:", e);
  }

  const duree = playlist.obtenirDureeTotale();
  console.log("Durée totale:", duree, "secondes");
  console.log("Durée totale (lisible):", formatDuree(duree));

  // si recherche vide
  try {
    await rechercherTitres("");
  } catch (e) {
    console.error("Erreur attendue (recherche vide):", (e as Error).message);
  }

  //lecture aléatoire
  
  playlist.jouerAleatoire();
}

main();
