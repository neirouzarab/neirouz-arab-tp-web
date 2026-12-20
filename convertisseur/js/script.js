// Facteurs de conversion vers une unité de base (mètre, kilogramme)
const CATEGORIES = {
  Longueur: { m: 1, km: 1000, cm: 0.01, mm: 0.001, mile: 1609.344, pouce: 0.0254 },
  Masse: { kg: 1, g: 0.001, mg: 0.000001, tonne: 1000, livre: 0.45359237 },
  Température: { "°C": null, "°F": null, K: null } // cas particulier : formules
};

const selCategorie = document.getElementById("categorie");
const selDepart = document.getElementById("depart");
const selArrivee = document.getElementById("arrivee");
const champValeur = document.getElementById("valeur");
const elErreur = document.getElementById("erreur");
const elResultat = document.getElementById("resultat");

// Remplit un <select> avec une liste de textes
function remplir(select, options) {
  select.innerHTML = "";
  options.forEach((o) => select.add(new Option(o, o)));
}

// Température : on passe toujours par les degrés Celsius
function versCelsius(v, u) {
  if (u === "°F") return (v - 32) * 5 / 9;
  if (u === "K") return v - 273.15;
  return v;
}
function depuisCelsius(c, u) {
  if (u === "°F") return c * 9 / 5 + 32;
  if (u === "K") return c + 273.15;
  return c;
}

function convertir(valeur, categorie, de, vers) {
  if (categorie === "Température") return depuisCelsius(versCelsius(valeur, de), vers);
  const f = CATEGORIES[categorie];
  return valeur * f[de] / f[vers];
}

function calculer() {
  // Accepte la virgule comme séparateur décimal
  const texte = champValeur.value.trim().replace(",", ".");
  elErreur.textContent = "";

  if (texte === "") {
    elResultat.textContent = "Entrez une valeur.";
    return;
  }
  const valeur = Number(texte);
  if (Number.isNaN(valeur)) {
    elErreur.textContent = "Veuillez saisir un nombre valide (ex. 12,5).";
    elResultat.textContent = "";
    return;
  }
  const r = convertir(valeur, selCategorie.value, selDepart.value, selArrivee.value);
  // Arrondi à 6 chiffres significatifs, affichage à la française
  const arrondi = Number(r.toPrecision(6));
  elResultat.textContent = `${valeur.toLocaleString("fr-FR")} ${selDepart.value} = ${arrondi.toLocaleString("fr-FR")} ${selArrivee.value}`;
}

function changerCategorie() {
  const unites = Object.keys(CATEGORIES[selCategorie.value]);
  remplir(selDepart, unites);
  remplir(selArrivee, unites);
  selArrivee.selectedIndex = 1; // deux unités différentes par défaut
  calculer();
}

function inverser() {
  [selDepart.value, selArrivee.value] = [selArrivee.value, selDepart.value];
  calculer();
}

remplir(selCategorie, Object.keys(CATEGORIES));
changerCategorie();

selCategorie.addEventListener("change", changerCategorie);
[selDepart, selArrivee].forEach((s) => s.addEventListener("change", calculer));
champValeur.addEventListener("input", calculer);
document.getElementById("inverser").addEventListener("click", inverser);
document.getElementById("formulaire").addEventListener("submit", (e) => e.preventDefault());
