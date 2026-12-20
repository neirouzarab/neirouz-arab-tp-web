// Pierre-Feuille-Ciseaux : première équipe à 5 points
const OBJECTIF = 5;
const CHOIX = ["pierre", "feuille", "ciseaux"];
// Clé = ce qui gagne, valeur = ce qu'il bat
const BAT = { pierre: "ciseaux", feuille: "pierre", ciseaux: "feuille" };

let scoreJoueur = 0;
let scoreOrdi = 0;

const elScoreJoueur = document.getElementById("score-joueur");
const elScoreOrdi = document.getElementById("score-ordi");
const elMessage = document.getElementById("message");
const elHistorique = document.getElementById("historique");
const boutonsChoix = document.querySelectorAll("[data-choix]");

// Renvoie "gagne", "perdu" ou "egalite" du point de vue du joueur
function resultat(joueur, ordi) {
  if (joueur === ordi) return "egalite";
  return BAT[joueur] === ordi ? "gagne" : "perdu";
}

function jouer(choixJoueur) {
  const choixOrdi = CHOIX[Math.floor(Math.random() * CHOIX.length)];
  const res = resultat(choixJoueur, choixOrdi);

  if (res === "gagne") scoreJoueur++;
  if (res === "perdu") scoreOrdi++;

  const texte = { gagne: "Gagné !", perdu: "Perdu…", egalite: "Égalité." }[res];
  elMessage.textContent = `Vous : ${choixJoueur} – Ordinateur : ${choixOrdi}. ${texte}`;
  elMessage.className = res;

  const ligne = document.createElement("li");
  ligne.textContent = `${choixJoueur} contre ${choixOrdi} → ${texte}`;
  elHistorique.prepend(ligne);

  majScores();
  verifierFin();
}

function majScores() {
  elScoreJoueur.textContent = scoreJoueur;
  elScoreOrdi.textContent = scoreOrdi;
}

function verifierFin() {
  if (scoreJoueur === OBJECTIF || scoreOrdi === OBJECTIF) {
    const victoire = scoreJoueur === OBJECTIF;
    elMessage.textContent = victoire ? "Vous remportez la partie !" : "L'ordinateur remporte la partie.";
    elMessage.className = victoire ? "gagne" : "perdu";
    boutonsChoix.forEach((b) => (b.disabled = true));
  }
}

function reinitialiser() {
  scoreJoueur = 0;
  scoreOrdi = 0;
  majScores();
  elHistorique.innerHTML = "";
  elMessage.textContent = "Choisissez pour commencer. Premier à 5 points gagne.";
  elMessage.className = "";
  boutonsChoix.forEach((b) => (b.disabled = false));
}

boutonsChoix.forEach((b) => b.addEventListener("click", () => jouer(b.dataset.choix)));
document.getElementById("rejouer").addEventListener("click", reinitialiser);
