// ===== T06 – Afficher deux cartes à l'écran =====
// La carte 1 montre des images, la carte 2 des mots anglais.
// Les deux cartes ont exactement un élément en commun : l'image de l'un correspond au mot de l'autre.

const etat = {
  cartes: [],
  choix: { image: null, mot: null },
};

// Mélange une copie de la liste (algorithme de Fisher-Yates).
function melanger(liste) {
  const copie = [...liste];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

function elementsCommuns(carteA, carteB) {
  return carteA.filter((id) => carteB.includes(id));
}

// Tire deux cartes au hasard dans le paquet et mélange l'ordre de leurs éléments.
// Fonctionne avec 2 cartes (sprint 1) comme avec les 13 cartes de T05.
function tirerDeuxCartes(paquet) {
  if (paquet.length < 2) {
    throw new Error("Il faut au moins deux cartes dans le paquet.");
  }
  const [carteA, carteB] = melanger(paquet);
  const communs = elementsCommuns(carteA, carteB);
  if (communs.length !== 1) {
    throw new Error(
      `Deux cartes doivent avoir exactement 1 élément en commun (trouvé : ${communs.length}).`
    );
  }
  return [melanger(carteA), melanger(carteB)];
}

function creerElement(id, type) {
  const entree = VOCABULAIRE[id];
  if (!entree) {
    throw new Error(`Élément absent du vocabulaire : ${id}`);
  }

  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.className = `element ${type}`;
  bouton.dataset.id = id;
  bouton.setAttribute("aria-pressed", "false");

  if (type === "image") {
    bouton.textContent = entree.image;
    bouton.setAttribute("aria-label", `Image : ${entree.traduction}`);
    // Petite rotation au hasard, comme sur un vrai jeu de cartes.
    const rotation = Math.round(Math.random() * 24 - 12);
    bouton.style.setProperty("--rotation", `${rotation}deg`);
  } else {
    bouton.textContent = entree.mot;
    bouton.lang = "en";
  }

  bouton.addEventListener("click", () => choisir(type, id, bouton));
  return bouton;
}

function afficherCarte(conteneur, carte, type) {
  conteneur.replaceChildren(...carte.map((id) => creerElement(id, type)));
}

function choisir(type, id, bouton) {
  bouton.parentElement.querySelectorAll(".element").forEach((autre) => {
    const estChoisi = autre === bouton;
    autre.classList.toggle("selectionne", estChoisi);
    autre.setAttribute("aria-pressed", String(estChoisi));
  });
  etat.choix[type] = id;
  mettreAJourSelection();

  // T07 : quand une image ET un mot sont choisis, vérifier la réponse ici.
}

function mettreAJourSelection() {
  const { image, mot } = etat.choix;
  const zone = document.getElementById("selection");
  const morceaux = [];
  if (image) morceaux.push(VOCABULAIRE[image].image);
  if (mot) morceaux.push(VOCABULAIRE[mot].mot);
  zone.textContent = morceaux.length
    ? `Ta sélection : ${morceaux.join(" + ")}`
    : "Touche une image, puis le mot anglais qui lui correspond.";
}

function nouvelleDonne() {
  etat.cartes = tirerDeuxCartes(CARTES);
  etat.choix = { image: null, mot: null };
  afficherCarte(document.getElementById("carte-images"), etat.cartes[0], "image");
  afficherCarte(document.getElementById("carte-mots"), etat.cartes[1], "mot");
  mettreAJourSelection();
}

document.getElementById("melanger").addEventListener("click", nouvelleDonne);
nouvelleDonne();
