// ===== Vocabulaire et cartes du jeu =====
//
// AJOUTER OU CHANGER L'IMAGE D'UN MOT
// 1. Mettre l'image dans le dossier images/, nommée comme le mot anglais en minuscules
//    (exemple : images/apple.webp). Image carrée, 256 x 256 pixels conseillés, en PNG, JPEG ou WebP,
//    libre de droits ou créée par nous.
// 2. Sur la ligne du mot, remplacer image: null par image: "images/apple.webp".
// 3. Ouvrir index.html : si une donnée est mal écrite, un encadré l'indique en haut de la page.
//
// Champs d'une ligne :
//   id         identifiant unique, en minuscules, sans espace (souvent le mot anglais)
//   mot        le mot anglais que le joueur doit écrire
//   traduction la traduction française (aide et accessibilité)
//   niveau     "debutant", "intermediaire" ou "avance"
//   image      chemin de l'image (ex. "images/apple.webp"), ou null tant qu'il n'y en a pas
//   emoji      image provisoire affichée tant que l'image manque ou ne se charge pas

const VOCABULAIRE = [
  { id: "apple", mot: "apple", traduction: "pomme",    niveau: "debutant", image: null, emoji: "🍎" },
  { id: "cat",   mot: "cat",   traduction: "chat",     niveau: "debutant", image: null, emoji: "🐱" },
  { id: "sun",   mot: "sun",   traduction: "soleil",   niveau: "debutant", image: null, emoji: "☀️" },
  { id: "book",  mot: "book",  traduction: "livre",    niveau: "debutant", image: null, emoji: "📖" },
  { id: "dog",   mot: "dog",   traduction: "chien",    niveau: "debutant", image: null, emoji: "🐶" },
  { id: "car",   mot: "car",   traduction: "voiture",  niveau: "debutant", image: null, emoji: "🚗" },
  { id: "house", mot: "house", traduction: "maison",   niveau: "debutant", image: null, emoji: "🏠" },
  { id: "tree",  mot: "tree",  traduction: "arbre",    niveau: "debutant", image: null, emoji: "🌳" },
  { id: "key",   mot: "key",   traduction: "clé",      niveau: "debutant", image: null, emoji: "🔑" },
  { id: "clock", mot: "clock", traduction: "horloge",  niveau: "debutant", image: null, emoji: "⏰" },
  { id: "water", mot: "water", traduction: "eau",      niveau: "debutant", image: null, emoji: "💧" },
  { id: "fish",  mot: "fish",  traduction: "poisson",  niveau: "debutant", image: null, emoji: "🐟" },
  { id: "star",  mot: "star",  traduction: "étoile",   niveau: "debutant", image: null, emoji: "⭐" },
];

// Le paquet : 13 cartes de 4 éléments, construites pour que deux cartes quelconques
// aient toujours exactement un élément en commun (comme au Dobble).
// T05 pourra générer ce paquet automatiquement pour d'autres listes de 13 mots.
const CARTES = [
  ["apple", "book", "house", "clock"],
  ["cat", "dog", "tree", "clock"],
  ["sun", "car", "key", "clock"],
  ["apple", "dog", "key", "water"],
  ["cat", "car", "house", "water"],
  ["sun", "book", "tree", "water"],
  ["apple", "car", "tree", "fish"],
  ["cat", "book", "key", "fish"],
  ["sun", "dog", "house", "fish"],
  ["apple", "cat", "sun", "star"],
  ["book", "dog", "car", "star"],
  ["house", "tree", "key", "star"],
  ["clock", "water", "fish", "star"],
];

// Réglages d'une partie.
const PARTIE = {
  manches: 10,
};
