// --- 1. Mode sombre / clair (préférence mémorisée) ---
const racine = document.documentElement;
const boutonTheme = document.getElementById("theme");

function appliquerTheme(theme) {
  if (theme === "sombre") racine.setAttribute("data-theme", "sombre");
  else racine.removeAttribute("data-theme");
  boutonTheme.textContent = theme === "sombre" ? "☀️" : "🌙";
}
appliquerTheme(localStorage.getItem("theme"));

boutonTheme.addEventListener("click", () => {
  const nouveau = racine.getAttribute("data-theme") === "sombre" ? "clair" : "sombre";
  localStorage.setItem("theme", nouveau);
  appliquerTheme(nouveau);
});

// --- 2. Bouton « retour en haut » (visible après 300 px de défilement) ---
const boutonHaut = document.getElementById("haut");
window.addEventListener("scroll", () => {
  boutonHaut.hidden = window.scrollY < 300;
});
boutonHaut.addEventListener("click", () => window.scrollTo({ top: 0 }));

// --- 3. Barres de compétences animées quand elles deviennent visibles ---
const observateur = new IntersectionObserver((entrees) => {
  entrees.forEach((entree) => {
    if (entree.isIntersecting) {
      entree.target.style.width = entree.target.dataset.niveau + "%";
      observateur.unobserve(entree.target);
    }
  });
});
document.querySelectorAll(".niveau").forEach((n) => observateur.observe(n));

// --- 4. Formulaire de contact avec validation ---
const form = document.getElementById("form-contact");

function erreur(id, message) {
  document.getElementById("err-" + id).textContent = message;
  document.getElementById(id).classList.toggle("invalide", message !== "");
  return message === "";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const formatEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const nomOk = erreur("nom", nom.length < 2 ? "Entrez votre nom." : "");
  const emailOk = erreur("email", !formatEmail.test(email) ? "Entrez une adresse e-mail valide." : "");
  const msgOk = erreur("message", message.length < 10 ? "Le message doit faire au moins 10 caractères." : "");

  const confirmation = document.getElementById("confirmation");
  if (nomOk && emailOk && msgOk) {
    confirmation.textContent = "Message prêt à envoyer (démonstration : aucun serveur n'est utilisé).";
    form.reset();
  } else {
    confirmation.textContent = "";
  }
});
