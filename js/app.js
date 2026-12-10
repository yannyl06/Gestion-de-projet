// ===== Dobble IT English : déroulement du jeu =====
// Une grande carte au milieu, une carte par joueur. Chaque carte de joueur a exactement
// une icône en commun avec celle du milieu. Le premier qui choisit le bon mot anglais
// parmi ses propositions marque le point.
//
//  T06  affichage des 3 cartes          T07  propositions de mots (Mélaine)
//  T08  déroulement d'une partie : accueil, manches chronométrées, pénalité, fin, revanche
//  Données : js/donnees.js (généré depuis data/, cartes/ et icones/) et js/reglages.js

const ELEMENTS_PAR_CARTE = 4;
const JOUEURS = ["j1", "j2"];
const NOMS_PAR_DEFAUT = { j1: "Joueur 1", j2: "Joueur 2" };

const parId = new Map();
const problemesAffiches = new Set();

const etat = {
  noms: { ...NOMS_PAR_DEFAUT },
  niveau: PARTIE.niveauParDefaut,
  manchesTotal: PARTIE.manchesParDefaut,
  manche: 1,
  scores: { j1: 0, j2: 0 },
  cartes: { milieu: [], j1: [], j2: [] },
  reponses: { j1: null, j2: null },
  mancheFinie: true,
  historique: [],
  chrono: { finA: 0, minuteur: null },
  blocages: { j1: null, j2: null },
};

const $ = (id) => document.getElementById(id);

// ----- Vérification des données -----

function elementsCommuns(carteA, carteB) {
  return carteA.filter((id) => carteB.includes(id));
}

function verifierDonnees() {
  const problemes = [];

  for (const entree of VOCABULAIRE) {
    if (parId.has(entree.id)) problemes.push(`Vocabulaire : l'id « ${entree.id} » existe deux fois.`);
    if (!entree.mot || !entree.traduction) problemes.push(`Vocabulaire : « ${entree.id} » incomplet.`);
    parId.set(entree.id, entree);
  }

  for (const { id: niveau, nom } of PARTIE.niveaux) {
    const paquet = PAQUETS[niveau];
    if (!paquet || paquet.length < 3) {
      problemes.push(`Paquet ${nom} : il faut au moins 3 cartes.`);
      continue;
    }
    paquet.forEach((carte, i) => {
      if (carte.length !== ELEMENTS_PAR_CARTE || new Set(carte).size !== carte.length) {
        problemes.push(`Paquet ${nom}, carte ${i + 1} : il faut ${ELEMENTS_PAR_CARTE} icônes différentes.`);
      }
      carte.forEach((id) => {
        if (!parId.has(id)) problemes.push(`Paquet ${nom}, carte ${i + 1} : « ${id} » est inconnu.`);
      });
    });
    for (let i = 0; i < paquet.length; i++) {
      for (let j = i + 1; j < paquet.length; j++) {
        if (elementsCommuns(paquet[i], paquet[j]).length !== 1) {
          problemes.push(`Paquet ${nom} : les cartes ${i + 1} et ${j + 1} n'ont pas exactement une icône commune.`);
        }
      }
    }
  }

  if (!PARTIE.manchesPossibles.includes(PARTIE.manchesParDefaut)) {
    problemes.push("Réglages : « manchesParDefaut » doit faire partie de « manchesPossibles ».");
  }
  for (const cle of ["propositionsParJoueur", "pointsParManche", "dureeMancheSecondes", "penaliteSecondes", "longueurPseudo"]) {
    if (!(Number(PARTIE[cle]) > 0)) problemes.push(`Réglages : « ${cle} » doit être un nombre positif.`);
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

function pluriel(n, mot) {
  return `${n} ${mot}${n > 1 ? "s" : ""}`;
}

// Pseudo temporaire : nettoyé, raccourci, jamais enregistré.
function nettoyerPseudo(texte, parDefaut) {
  const propre = texte.trim().replace(/\s+/g, " ").slice(0, PARTIE.longueurPseudo);
  return propre || parDefaut;
}

// ----- Écrans -----

function afficherEcran(nom) {
  $("accueil").hidden = nom !== "accueil";
  $("jeu").hidden = nom !== "jeu";
  $("fin").hidden = true;
  window.scrollTo(0, 0);
}

function creerSegments(conteneur, nom, options, valeurParDefaut) {
  conteneur.replaceChildren(
    ...options.map(({ valeur, texte }) => {
      const label = document.createElement("label");
      label.className = "segment";
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = nom;
      radio.value = String(valeur);
      radio.checked = valeur === valeurParDefaut;
      const span = document.createElement("span");
      span.textContent = texte;
      label.append(radio, span);
      return label;
    })
  );
}

function preparerAccueil() {
  creerSegments(
    $("segments-niveau"),
    "niveau",
    PARTIE.niveaux.map((n) => ({ valeur: n.id, texte: n.nom })),
    PARTIE.niveauParDefaut
  );
  creerSegments(
    $("segments-manches"),
    "manches",
    PARTIE.manchesPossibles.map((n) => ({ valeur: n, texte: String(n) })),
    PARTIE.manchesParDefaut
  );
  $("regle-propositions").textContent = pluriel(PARTIE.propositionsParJoueur, "proposition");
  $("regle-penalite").textContent = pluriel(PARTIE.penaliteSecondes, "seconde");
  $("regle-duree").textContent = pluriel(PARTIE.dureeMancheSecondes, "seconde");
  for (const joueur of JOUEURS) $(`pseudo-${joueur}`).maxLength = PARTIE.longueurPseudo;
}

function appliquerNoms() {
  for (const joueur of JOUEURS) {
    $(`nom-${joueur}`).textContent = etat.noms[joueur];
    $(`nom-score-${joueur}`).textContent = etat.noms[joueur];
    $(`propositions-${joueur}`).setAttribute("aria-label", `Propositions de ${etat.noms[joueur]}`);
  }
}

// ----- Cartes -----

// Centre des 4 emplacements d'icône sur une carte ronde (en % de la carte).
const EMPLACEMENTS = [
  [32, 33],
  [68, 32],
  [33, 67],
  [67, 67],
];

function creerElement(id, emplacement) {
  const entree = parId.get(id);
  const element = document.createElement("span");
  element.className = "element";
  element.dataset.id = id;
  element.setAttribute("role", "img");
  element.setAttribute("aria-label", entree.traduction);

  const img = document.createElement("img");
  img.src = entree.image;
  img.alt = "";
  img.draggable = false;
  img.addEventListener("error", () => {
    img.replaceWith(document.createTextNode(entree.emoji));
    element.classList.add("secours");
    afficherProbleme(`Icône introuvable pour « ${entree.id} » : ${entree.image}`);
  });
  element.append(img);

  // Position légèrement décalée et tournée (±25°), comme le prévoit la maquette de carte.
  const [x, y] = emplacement;
  element.style.setProperty("--x", `${(x + auHasard(-2.5, 2.5)).toFixed(1)}%`);
  element.style.setProperty("--y", `${(y + auHasard(-2.5, 2.5)).toFixed(1)}%`);
  element.style.setProperty("--r", `${Math.round(auHasard(-25, 25))}deg`);
  element.style.setProperty("--s", auHasard(0.9, 1.05).toFixed(2));
  return element;
}

function afficherCarte(conteneur, carte) {
  const emplacements = melanger(EMPLACEMENTS);
  conteneur.replaceChildren(...carte.map((id, rang) => creerElement(id, emplacements[rang])));
  conteneur.classList.remove("distribue");
  void conteneur.offsetWidth;
  conteneur.classList.add("distribue");
}

// Entoure l'icône commune sur la carte du joueur et sur celle du milieu.
function surligner(joueur) {
  const id = etat.reponses[joueur];
  for (const carte of [`carte-${joueur}`, "carte-milieu"]) {
    $(carte).querySelector(`[data-id="${id}"]`)?.classList.add("trouve");
  }
}

// ----- Propositions de mots (T07) -----

function genererPropositions(joueur) {
  const bonne = etat.reponses[joueur];
  // D'abord les autres icônes visibles, pour qu'on ne puisse pas deviner sans regarder les cartes,
  // puis d'autres mots du même niveau si besoin.
  const visibles = melanger(
    [...new Set([...etat.cartes[joueur], ...etat.cartes.milieu])].filter((id) => id !== bonne)
  );
  const autres = melanger(
    VOCABULAIRE.filter((e) => e.niveau === etat.niveau && e.id !== bonne && !visibles.includes(e.id)).map((e) => e.id)
  );
  const leurres = [...visibles, ...autres].slice(0, PARTIE.propositionsParJoueur - 1);
  return melanger([bonne, ...leurres]);
}

function afficherPropositions(joueur) {
  const boutons = genererPropositions(joueur).map((id) => {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "proposition";
    bouton.lang = "en";
    bouton.dataset.id = id;
    bouton.textContent = parId.get(id).mot;
    bouton.addEventListener("click", () => choisirProposition(joueur, id, bouton));
    return bouton;
  });
  $(`propositions-${joueur}`).replaceChildren(...boutons);
}

function boutonsDe(joueur) {
  return [...$(`propositions-${joueur}`).querySelectorAll(".proposition")];
}

function revelerBonneReponse(joueur) {
  boutonsDe(joueur)
    .find((b) => b.dataset.id === etat.reponses[joueur])
    ?.classList.add("bonne");
}

// ----- Chrono de la manche -----

function arreterChrono() {
  clearInterval(etat.chrono.minuteur);
  etat.chrono.minuteur = null;
}

function afficherChrono(resteMs) {
  const total = PARTIE.dureeMancheSecondes * 1000;
  const part = Math.max(0, Math.min(1, resteMs / total));
  $("chrono-barre").style.width = `${(part * 100).toFixed(1)}%`;
  $("chrono-texte").textContent = `${Math.ceil(Math.max(0, resteMs) / 1000)} s`;
  // La barre passe au rouge dans le dernier tiers du temps.
  $("chrono-barre").classList.toggle("presse", resteMs <= total / 3);
}

function lancerChrono() {
  arreterChrono();
  etat.chrono.finA = Date.now() + PARTIE.dureeMancheSecondes * 1000;
  afficherChrono(PARTIE.dureeMancheSecondes * 1000);
  etat.chrono.minuteur = setInterval(() => {
    const reste = etat.chrono.finA - Date.now();
    afficherChrono(reste);
    if (reste <= 0) tempsEcoule();
  }, 100);
}

function tempsEcoule() {
  if (etat.mancheFinie) return;
  for (const joueur of JOUEURS) {
    surligner(joueur);
    revelerBonneReponse(joueur);
  }
  terminerManche(null, "temps", `Temps écoulé ! ${texteReponses()}`);
}

// ----- Pénalité après une erreur -----

function leverBlocage(joueur) {
  clearInterval(etat.blocages[joueur]);
  etat.blocages[joueur] = null;
}

function bloquer(joueur) {
  leverBlocage(joueur);
  const finA = Date.now() + PARTIE.penaliteSecondes * 1000;
  boutonsDe(joueur).forEach((b) => (b.disabled = true));

  const majTexte = () => {
    $(`retour-${joueur}`).textContent = `Raté ! Bloqué ${Math.ceil((finA - Date.now()) / 1000)} s`;
  };
  majTexte();
  etat.blocages[joueur] = setInterval(() => {
    if (Date.now() < finA) {
      majTexte();
      return;
    }
    leverBlocage(joueur);
    if (etat.mancheFinie) return;
    boutonsDe(joueur).forEach((b) => (b.disabled = b.classList.contains("fausse")));
    $(`retour-${joueur}`).textContent = "À toi de rejouer !";
  }, 100);
}

// ----- Déroulement d'une partie (T08) -----

function mettreAJourBarre() {
  $("manche").textContent = `${etat.manche}/${etat.manchesTotal}`;
  $("score-j1").textContent = etat.scores.j1;
  $("score-j2").textContent = etat.scores.j2;
}

function texteReponses() {
  const [a, b] = JOUEURS.map((j) => parId.get(etat.reponses[j]));
  return `${etat.noms.j1} : « ${a.mot} », ${etat.noms.j2} : « ${b.mot} ».`;
}

function distribuer() {
  const [milieu, carteJ1, carteJ2] = melanger(PAQUETS[etat.niveau]);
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
    leverBlocage(joueur);
    afficherPropositions(joueur);
    $(`retour-${joueur}`).textContent = "";
  }
  $("message").textContent = "";
  $("suivante").hidden = true;
  mettreAJourBarre();
  lancerChrono();
}

// gagnant : "j1", "j2" ou null ; issue : "trouve" ou "temps".
function terminerManche(gagnant, issue, texte) {
  etat.mancheFinie = true;
  arreterChrono();
  for (const joueur of JOUEURS) {
    leverBlocage(joueur);
    boutonsDe(joueur).forEach((b) => (b.disabled = true));
  }
  etat.historique.push({
    manche: etat.manche,
    gagnant,
    issue,
    mot: gagnant ? parId.get(etat.reponses[gagnant]) : null,
  });
  $("message").textContent = texte;
  $("suivante").textContent = etat.manche >= etat.manchesTotal ? "Voir le résultat" : "Manche suivante";
  $("suivante").hidden = false;
  mettreAJourBarre();
}

function choisirProposition(joueur, id, bouton) {
  if (etat.mancheFinie || etat.blocages[joueur] || bouton.disabled) return;

  if (id === etat.reponses[joueur]) {
    etat.scores[joueur] += PARTIE.pointsParManche;
    bouton.classList.add("bonne");
    surligner(joueur);
    $(`retour-${joueur}`).textContent = `Bravo ! +${pluriel(PARTIE.pointsParManche, "point")}`;
    const mot = parId.get(id);
    terminerManche(joueur, "trouve", `${etat.noms[joueur]} gagne la manche : « ${mot.mot} » (${mot.traduction}).`);
  } else {
    bouton.classList.add("fausse");
    bloquer(joueur);
  }
}

function mancheSuivante() {
  if (!etat.mancheFinie) return;
  if (etat.manche >= etat.manchesTotal) {
    afficherFin();
    return;
  }
  etat.manche += 1;
  distribuer();
}

function demarrerPartie() {
  etat.manche = 1;
  etat.scores = { j1: 0, j2: 0 };
  etat.historique = [];
  appliquerNoms();
  afficherEcran("jeu");
  distribuer();
}

function quitter() {
  arreterChrono();
  JOUEURS.forEach(leverBlocage);
  etat.mancheFinie = true;
  afficherEcran("accueil");
}

function afficherFin() {
  const { j1, j2 } = etat.scores;
  const gagnant = j1 === j2 ? null : j1 > j2 ? "j1" : "j2";
  $("titre-fin").textContent = gagnant ? `Bravo ${etat.noms[gagnant]} !` : "Égalité !";
  $("resultat").textContent = gagnant
    ? `${etat.noms[gagnant]} gagne ${Math.max(j1, j2)} à ${Math.min(j1, j2)}.`
    : `${j1} partout.`;

  $("recap").replaceChildren(
    ...etat.historique.map((m) => {
      const item = document.createElement("li");
      const numero = document.createElement("span");
      numero.className = "recap-manche";
      numero.textContent = `Manche ${m.manche}`;
      const detail = document.createElement("span");
      if (m.gagnant) {
        detail.textContent = `${etat.noms[m.gagnant]} · ${m.mot.mot}`;
        item.className = `recap-${m.gagnant}`;
      } else {
        detail.textContent = "Temps écoulé";
        item.className = "recap-personne";
      }
      item.append(numero, detail);
      return item;
    })
  );
  $("fin").hidden = false;
  $("revanche").focus();
}

// ----- Démarrage -----

const problemes = verifierDonnees();
problemes.forEach(afficherProbleme);

if (problemes.length > 0) {
  afficherEcran("jeu");
} else {
  preparerAccueil();

  $("form-accueil").addEventListener("submit", (evenement) => {
    evenement.preventDefault();
    const formulaire = new FormData(evenement.target);
    const niveau = formulaire.get("niveau");
    const manches = Number(formulaire.get("manches"));
    etat.niveau = PAQUETS[niveau] ? niveau : PARTIE.niveauParDefaut;
    etat.manchesTotal = PARTIE.manchesPossibles.includes(manches) ? manches : PARTIE.manchesParDefaut;
    etat.noms = {
      j1: nettoyerPseudo($("pseudo-j1").value, NOMS_PAR_DEFAUT.j1),
      j2: nettoyerPseudo($("pseudo-j2").value, NOMS_PAR_DEFAUT.j2),
    };
    if (etat.noms.j1.toLowerCase() === etat.noms.j2.toLowerCase()) {
      etat.noms = { j1: `${etat.noms.j1} 1`, j2: `${etat.noms.j2} 2` };
    }
    demarrerPartie();
  });

  $("suivante").addEventListener("click", mancheSuivante);
  $("quitter").addEventListener("click", quitter);
  $("revanche").addEventListener("click", demarrerPartie);
  $("changer").addEventListener("click", quitter);
}
