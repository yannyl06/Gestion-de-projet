// ===== Le jeu : une carte au milieu, une carte par joueur =====
// Chaque carte de joueur a exactement une icône en commun avec la carte du milieu.
// 5 propositions de mots anglais (boutons CTA) s'affichent sous chaque carte Dobble.
// Le premier joueur qui sélectionne le bon mot valide le point de la manche.

const NIVEAUX = ["debutant", "intermediaire", "avance"];
const ELEMENTS_PAR_CARTE = 4;
const NB_PROPOSITIONS = PARTIE.propositionsParJoueur || 5;
const JOUEURS = ["j1", "j2"];
const NOMS = { j1: "Joueur 1", j2: "Joueur 2" };

const parId = new Map();
const problemesAffiches = new Set();

const etat = {
  manche: 1,
  scores: { j1: 0, j2: 0 },
  cartes: { milieu: [], j1: [], j2: [] },
  reponses: { j1: null, j2: null },
  mancheFinie: false,
};

const $ = (id) => document.getElementById(id);

// ----- Vérification des données de donnees.js -----

function elementsCommuns(carteA, carteB) {
  return carteA.filter((id) => carteB.includes(id));
}

function verifierDonnees() {
  const problemes = [];

  VOCABULAIRE.forEach((entree, i) => {
    const ligne = `Vocabulaire, ligne ${i + 1}`;
    if (!entree.id || typeof entree.id !== "string" || /\s/.test(entree.id)) {
      problemes.push(`${ligne} : « id » manquant ou avec des espaces.`);
      return;
    }
    if (parId.has(entree.id)) problemes.push(`${ligne} : l'id « ${entree.id} » existe déjà.`);
    if (!entree.mot) problemes.push(`${ligne} (${entree.id}) : « mot » manquant.`);
    if (!entree.traduction) problemes.push(`${ligne} (${entree.id}) : « traduction » manquante.`);
    if (!NIVEAUX.includes(entree.niveau)) {
      problemes.push(`${ligne} (${entree.id}) : « niveau » doit être ${NIVEAUX.join(", ")}.`);
    }
    if (!entree.image && !entree.emoji) {
      problemes.push(`${ligne} (${entree.id}) : il faut une « image » ou un « emoji ».`);
    }
    parId.set(entree.id, entree);
  });

  if (VOCABULAIRE.length < NB_PROPOSITIONS) {
    problemes.push(`Il faut au moins ${NB_PROPOSITIONS} mots dans le vocabulaire pour afficher ${NB_PROPOSITIONS} propositions.`);
  }

  if (CARTES.length < 3) problemes.push("Il faut au moins 3 cartes dans le paquet.");

  CARTES.forEach((carte, i) => {
    const nom = `Carte ${i + 1}`;
    if (carte.length !== ELEMENTS_PAR_CARTE) {
      problemes.push(`${nom} : ${carte.length} éléments au lieu de ${ELEMENTS_PAR_CARTE}.`);
    }
    if (new Set(carte).size !== carte.length) problemes.push(`${nom} : un élément est en double.`);
    carte.forEach((id) => {
      if (!parId.has(id)) problemes.push(`${nom} : « ${id} » n'est pas dans le vocabulaire.`);
    });
  });

  // Règle du jeu : deux cartes du paquet ont toujours exactement un élément en commun.
  for (let i = 0; i < CARTES.length; i++) {
    for (let j = i + 1; j < CARTES.length; j++) {
      const n = elementsCommuns(CARTES[i], CARTES[j]).length;
      if (n !== 1) problemes.push(`Cartes ${i + 1} et ${j + 1} : ${n} éléments en commun au lieu de 1.`);
    }
  }

  return problemes;
}

function afficherProbleme(message) {
  if (problemesAffiches.has(message)) return;
  problemesAffiches.add(message);
  console.warn(message);
  const item = document.createElement("li");
  item.textContent = message;
  $("problemes").querySelector("ul").append(item);
  $("problemes").hidden = false;
}

// ----- Outils -----

function melanger(liste) {
  const copie = [...liste];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

function auHasard(min, max) {
  return min + Math.random() * (max - min);
}

// ----- Affichage des cartes -----

// Emplacements des 4 éléments sur une carte ronde (centre, en % de la carte).
const EMPLACEMENTS = [
  [32, 33],
  [68, 32],
  [33, 67],
  [67, 67],
];

function contenuImage(entree) {
  const repli = () => document.createTextNode(entree.emoji || "❓");
  if (!entree.image) return repli();

  const img = document.createElement("img");
  img.src = entree.image;
  img.alt = "";
  img.draggable = false;
  img.addEventListener("error", () => {
    img.replaceWith(repli());
    afficherProbleme(`Image introuvable pour « ${entree.id} » : ${entree.image}`);
  });
  return img;
}

function creerElement(id, emplacement) {
  const entree = parId.get(id);
  const element = document.createElement("span");
  element.className = "element";
  element.dataset.id = id;
  element.setAttribute("role", "img");
  element.setAttribute("aria-label", entree.traduction);
  element.append(contenuImage(entree));

  // Position, angle et taille légèrement au hasard, comme sur une vraie carte imprimée.
  const [x, y] = emplacement;
  element.style.setProperty("--x", `${(x + auHasard(-2.5, 2.5)).toFixed(1)}%`);
  element.style.setProperty("--y", `${(y + auHasard(-2.5, 2.5)).toFixed(1)}%`);
  element.style.setProperty("--r", `${Math.round(auHasard(-18, 18))}deg`);
  element.style.setProperty("--s", auHasard(0.86, 1.06).toFixed(2));
  return element;
}

function afficherCarte(conteneur, carte) {
  const emplacements = melanger(EMPLACEMENTS);
  conteneur.replaceChildren(...carte.map((id, rang) => creerElement(id, emplacements[rang])));
  conteneur.classList.remove("distribue");
  void conteneur.offsetWidth;
  conteneur.classList.add("distribue");
}

function surligner(joueur) {
  const id = etat.reponses[joueur];
  for (const carte of [`carte-${joueur}`, "carte-milieu"]) {
    $(carte).querySelector(`[data-id="${id}"]`)?.classList.add(`trouve-${joueur}`);
  }
}

// ----- 5 propositions de mots (boutons CTA sous les cartes) -----

function genererPropositions(joueur) {
  const bonneReponse = etat.reponses[joueur];

  // Priorité aux autres icônes visibles sur la carte du joueur et la carte du milieu
  // pour éviter qu'un joueur devine sans repérer le vrai point commun.
  const leurresVisibles = melanger(
    [...new Set([...etat.cartes[joueur], ...etat.cartes.milieu])].filter((id) => id !== bonneReponse)
  );

  const autresMots = melanger(
    VOCABULAIRE.map((e) => e.id).filter((id) => id !== bonneReponse && !leurresVisibles.includes(id))
  );

  const leurres = [...leurresVisibles, ...autresMots].slice(0, NB_PROPOSITIONS - 1);
  return melanger([bonneReponse, ...leurres]);
}

function afficherPropositions(joueur) {
  const conteneur = $(`propositions-${joueur}`);
  const propositions = genererPropositions(joueur);

  const boutons = propositions.map((id) => {
    const entree = parId.get(id);
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "proposition";
    bouton.lang = "en";
    bouton.dataset.id = id;
    bouton.setAttribute("aria-pressed", "false");
    bouton.textContent = entree.mot;
    bouton.addEventListener("click", () => choisirProposition(joueur, id, bouton));
    return bouton;
  });

  conteneur.replaceChildren(...boutons);
}

function desactiverPropositions() {
  for (const joueur of JOUEURS) {
    $(`propositions-${joueur}`)
      .querySelectorAll(".proposition")
      .forEach((bouton) => {
        bouton.disabled = true;
      });
  }
}

function revelerBonBouton(joueur) {
  const id = etat.reponses[joueur];
  const bouton = $(`propositions-${joueur}`).querySelector(`.proposition[data-id="${id}"]`);
  if (bouton) bouton.classList.add("bonne");
}

// ----- Déroulement d'une partie -----

function mettreAJourTableau() {
  $("manche").textContent = `${etat.manche}/${PARTIE.manches}`;
  $("score-j1").textContent = etat.scores.j1;
  $("score-j2").textContent = etat.scores.j2;
}

function distribuer() {
  const [milieu, carteJ1, carteJ2] = melanger(CARTES);
  etat.cartes = { milieu, j1: carteJ1, j2: carteJ2 };
  etat.reponses = {
    j1: elementsCommuns(carteJ1, milieu)[0],
    j2: elementsCommuns(carteJ2, milieu)[0],
  };
  etat.mancheFinie = false;

  afficherCarte($("carte-milieu"), milieu);
  afficherCarte($("carte-j1"), carteJ1);
  afficherCarte($("carte-j2"), carteJ2);

  for (const joueur of JOUEURS) {
    afficherPropositions(joueur);
    $(`retour-${joueur}`).textContent = "";
  }
  $("message").textContent = "";
  $("montrer").textContent = "Montrer la réponse";
  mettreAJourTableau();
}

function terminerManche(texte) {
  etat.mancheFinie = true;
  desactiverPropositions();
  $("message").textContent = texte;
  $("montrer").textContent = etat.manche >= PARTIE.manches ? "Voir le résultat" : "Manche suivante";
  mettreAJourTableau();
}

function choisirProposition(joueur, idChoisi, bouton) {
  if (etat.mancheFinie || bouton.disabled) return;

  bouton.setAttribute("aria-pressed", "true");
  const attendu = parId.get(etat.reponses[joueur]);

  if (idChoisi === etat.reponses[joueur]) {
    etat.scores[joueur] += 1;
    bouton.classList.add("bonne");
    surligner(joueur);
    $(`retour-${joueur}`).textContent = "Bravo ! +1 point";
    terminerManche(`${NOMS[joueur]} gagne la manche : « ${attendu.mot} » (${attendu.traduction}).`);
  } else {
    const choisi = parId.get(idChoisi);
    bouton.classList.add("fausse");
    bouton.disabled = true;
    $(`retour-${joueur}`).textContent = `Ce n'est pas « ${choisi.mot} », essaie encore !`;
  }
}

function montrerOuContinuer() {
  if (!etat.mancheFinie) {
    JOUEURS.forEach((joueur) => {
      surligner(joueur);
      revelerBonBouton(joueur);
    });
    const [a, b] = JOUEURS.map((j) => parId.get(etat.reponses[j]));
    terminerManche(
      `Réponses : Joueur 1 « ${a.mot} » (${a.traduction}), Joueur 2 « ${b.mot} » (${b.traduction}).`
    );
    return;
  }
  if (etat.manche >= PARTIE.manches) {
    afficherFin();
    return;
  }
  etat.manche += 1;
  distribuer();
}

function afficherFin() {
  const { j1, j2 } = etat.scores;
  $("resultat").textContent =
    j1 === j2
      ? `Égalité, ${j1} à ${j2}.`
      : `${j1 > j2 ? "Joueur 1" : "Joueur 2"} gagne ${Math.max(j1, j2)} à ${Math.min(j1, j2)}.`;
  $("fin").hidden = false;
  $("rejouer").focus();
}

function nouvellePartie() {
  etat.manche = 1;
  etat.scores = { j1: 0, j2: 0 };
  $("fin").hidden = true;
  distribuer();
}

// ----- Démarrage -----

const problemes = verifierDonnees();
problemes.forEach(afficherProbleme);

if (problemes.length === 0) {
  $("montrer").addEventListener("click", montrerOuContinuer);
  $("nouvelle-partie").addEventListener("click", nouvellePartie);
  $("rejouer").addEventListener("click", nouvellePartie);
  nouvellePartie();
}
