// --- Menu hamburger ---
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

function basculerMenu(ouvrir) {
  menu.classList.toggle("ouvert", ouvrir);
  burger.setAttribute("aria-expanded", String(ouvrir));
  burger.textContent = ouvrir ? "✕" : "☰";
}
burger.addEventListener("click", () => basculerMenu(!menu.classList.contains("ouvert")));
// Referme le menu après un clic sur un lien
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => basculerMenu(false)));

// --- Formulaire de réservation ---
const form = document.getElementById("form-resa");
const champDate = document.getElementById("date");

// Date du jour au format AAAA-MM-JJ : empêche de réserver dans le passé
const aujourdhui = new Date().toISOString().split("T")[0];
champDate.min = aujourdhui;

function erreur(idChamp, message) {
  document.getElementById("err-" + idChamp).textContent = message;
  document.getElementById(idChamp).classList.toggle("invalide", message !== "");
  return message === "";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nom = document.getElementById("nom").value.trim();
  const date = champDate.value;
  const n = Number(document.getElementById("personnes").value);

  // Chaque test est évalué (pas de court-circuit) pour afficher toutes les erreurs
  const nomOk = erreur("nom", nom.length < 2 ? "Entrez votre nom (2 lettres minimum)." : "");
  const dateOk = erreur("date", date === "" ? "Choisissez une date." : date < aujourdhui ? "La date ne peut pas être passée." : "");
  const persOk = erreur("personnes", !Number.isInteger(n) || n < 1 || n > 12 ? "Entrez un nombre entre 1 et 12." : "");

  const confirmation = document.getElementById("confirmation");
  if (nomOk && dateOk && persOk) {
    confirmation.textContent = `Merci ${nom} ! Table pour ${n} le ${new Date(date).toLocaleDateString("fr-FR")} enregistrée.`;
    form.reset();
  } else {
    confirmation.textContent = "";
  }
});
