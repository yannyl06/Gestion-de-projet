// ===== Réglages d'une partie (à modifier librement) =====

const PARTIE = {
  niveaux: [
    { id: "debutant", nom: "Débutant" },
    { id: "intermediaire", nom: "Intermédiaire" },
    { id: "avance", nom: "Avancé" },
  ],
  niveauParDefaut: "debutant",
  manchesPossibles: [5, 10, 15],
  manchesParDefaut: 10,
  propositionsParJoueur: 5,  // boutons de réponse sous chaque carte (T07)
  pointsParManche: 1,        // points du joueur qui trouve en premier
  dureeMancheSecondes: 15,   // chrono d'une manche ; à zéro, la réponse s'affiche et personne ne marque
  penaliteSecondes: 2,       // une erreur bloque les boutons du joueur ce temps-là
  longueurPseudo: 12,        // pseudos temporaires, jamais enregistrés
};
