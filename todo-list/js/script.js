// To-Do List avec sauvegarde dans localStorage
const CLE = "todo-taches";
let taches = JSON.parse(localStorage.getItem(CLE)) || []; // [{id, texte, terminee}]
let filtre = "toutes";

const formulaire = document.getElementById("formulaire");
const champ = document.getElementById("nouvelle-tache");
const elErreur = document.getElementById("erreur");
const elListe = document.getElementById("liste");
const elCompteur = document.getElementById("compteur");

function sauvegarder() {
  localStorage.setItem(CLE, JSON.stringify(taches));
}

function ajouter(texte) {
  taches.push({ id: Date.now(), texte, terminee: false });
  sauvegarder();
  afficher();
}

function afficher() {
  elListe.innerHTML = "";
  const visibles = taches.filter((t) =>
    filtre === "toutes" ? true : filtre === "actives" ? !t.terminee : t.terminee
  );

  visibles.forEach((t) => {
    const li = document.createElement("li");
    li.className = t.terminee ? "terminee" : "";

    const coche = document.createElement("input");
    coche.type = "checkbox";
    coche.checked = t.terminee;
    coche.setAttribute("aria-label", "Terminée : " + t.texte);
    coche.addEventListener("change", () => {
      t.terminee = coche.checked;
      sauvegarder();
      afficher();
    });

    const span = document.createElement("span");
    span.textContent = t.texte; // textContent évite l'injection de HTML

    const sup = document.createElement("button");
    sup.type = "button";
    sup.textContent = "Supprimer";
    sup.addEventListener("click", () => {
      taches = taches.filter((x) => x.id !== t.id);
      sauvegarder();
      afficher();
    });

    li.append(coche, span, sup);
    elListe.append(li);
  });

  const restantes = taches.filter((t) => !t.terminee).length;
  elCompteur.textContent = `${restantes} tâche${restantes > 1 ? "s" : ""} restante${restantes > 1 ? "s" : ""}`;
}

// Entrée dans le champ déclenche aussi l'évènement "submit"
formulaire.addEventListener("submit", (e) => {
  e.preventDefault();
  const texte = champ.value.trim();
  if (texte === "") {
    elErreur.textContent = "Écrivez une tâche avant de l'ajouter.";
    return;
  }
  elErreur.textContent = "";
  ajouter(texte);
  champ.value = "";
  champ.focus();
});

document.querySelectorAll("[data-filtre]").forEach((b) =>
  b.addEventListener("click", () => {
    filtre = b.dataset.filtre;
    document.querySelectorAll("[data-filtre]").forEach((x) => x.classList.toggle("actif", x === b));
    afficher();
  })
);

afficher();
