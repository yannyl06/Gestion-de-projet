// ===== Vocabulaire IT Hardware et cartes du jeu =====
//
// Source : data/vocabulaire_it_hardware.csv (57 mots vérifiés du cours d'anglais B1).
// Ce fichier charge un paquet de 13 mots (niveau Débutant) pour générer 13 cartes de 4 éléments.
//
// AJOUTER OU CHANGER L'IMAGE D'UN MOT
// 1. Mettre l'image dans le dossier images/, nommée comme l'id en minuscules
//    (exemple : images/laptop.webp). Image carrée, 256 x 256 pixels conseillés, en PNG, JPEG ou WebP,
//    libre de droits ou créée par nous.
// 2. Sur la ligne du mot, remplacer image: null par image: "images/laptop.webp".
// 3. Ouvrir index.html : si une donnée est mal écrite, un encadré l'indique en haut de la page.
//
// Champs d'une ligne :
//   id         identifiant unique, en minuscules, sans espace
//   mot        la traduction anglaise affichée sur les boutons CTA
//   traduction le mot en français (aide et accessibilité)
//   niveau     "debutant", "intermediaire" ou "avance"
//   image      chemin de l'image (ex. "images/laptop.webp"), ou null tant qu'il n'y en a pas
//   emoji      icône provisoire affichée tant que l'image manque ou ne se charge pas

const VOCABULAIRE = [
  { id: "laptop",      mot: "Laptop",      traduction: "Ordinateur portable",            niveau: "debutant", image: null, emoji: "💻" },
  { id: "desktop",     mot: "Desktop",     traduction: "Ordinateur de bureau",           niveau: "debutant", image: null, emoji: "🖥️" },
  { id: "tablet",      mot: "Tablet",      traduction: "Tablette",                       niveau: "debutant", image: null, emoji: "📱" },
  { id: "keyboard",    mot: "Keyboard",    traduction: "Clavier",                        niveau: "debutant", image: null, emoji: "⌨️" },
  { id: "headset",     mot: "Headset",     traduction: "Casque avec micro",              niveau: "debutant", image: null, emoji: "🎧" },
  { id: "cursor",      mot: "Cursor",      traduction: "Curseur",                        niveau: "debutant", image: null, emoji: "🖱️" },
  { id: "settings",    mot: "Settings",    traduction: "Paramètres",                     niveau: "debutant", image: null, emoji: "⚙️" },
  { id: "delete",      mot: "Delete",      traduction: "Supprimer",                      niveau: "debutant", image: null, emoji: "🗑️" },
  { id: "folder",      mot: "Folder",      traduction: "Dossier / Répertoire",           niveau: "debutant", image: null, emoji: "📁" },
  { id: "plug",        mot: "Plug",        traduction: "Fiche électrique / Prise mâle",  niveau: "debutant", image: null, emoji: "🔌" },
  { id: "power-cable", mot: "Power cable", traduction: "Câble d'alimentation",           niveau: "debutant", image: null, emoji: "⚡" },
  { id: "screwdriver", mot: "Screwdriver", traduction: "Tournevis",                      niveau: "debutant", image: null, emoji: "🪛" },
  { id: "dot-com",     mot: "Dot com",     traduction: "Point com (.com)",               niveau: "debutant", image: null, emoji: "🌐" },
];

// Le paquet : 13 cartes de 4 éléments, construites pour que deux cartes quelconques
// aient toujours exactement un élément en commun (comme au Dobble).
// T05 pourra générer ce paquet automatiquement pour d'autres listes de 13 mots.
const CARTES = [
  ["laptop", "keyboard", "settings", "plug"],
  ["desktop", "headset", "delete", "plug"],
  ["tablet", "cursor", "folder", "plug"],
  ["laptop", "headset", "folder", "power-cable"],
  ["desktop", "cursor", "settings", "power-cable"],
  ["tablet", "keyboard", "delete", "power-cable"],
  ["laptop", "cursor", "delete", "screwdriver"],
  ["desktop", "keyboard", "folder", "screwdriver"],
  ["tablet", "headset", "settings", "screwdriver"],
  ["laptop", "desktop", "tablet", "dot-com"],
  ["keyboard", "headset", "cursor", "dot-com"],
  ["settings", "delete", "folder", "dot-com"],
  ["plug", "power-cable", "screwdriver", "dot-com"],
];

// Réglages d'une partie.
const PARTIE = {
  manches: 10,
  propositionsParJoueur: 5,
};
