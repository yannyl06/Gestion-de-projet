// ===== Données du jeu : version provisoire du sprint 1 =====
// T03 remplacera ce vocabulaire par les mots vérifiés du cours d'anglais de B1.
// T04 remplacera les emojis par de vraies images (fichiers d'un dossier images/).

const VOCABULAIRE = {
  apple: { mot: "apple", image: "🍎", traduction: "pomme" },
  cat:   { mot: "cat",   image: "🐱", traduction: "chat" },
  sun:   { mot: "sun",   image: "☀️", traduction: "soleil" },
  book:  { mot: "book",  image: "📖", traduction: "livre" },
  dog:   { mot: "dog",   image: "🐶", traduction: "chien" },
  car:   { mot: "car",   image: "🚗", traduction: "voiture" },
  house: { mot: "house", image: "🏠", traduction: "maison" },
};

// Deux cartes préparées à la main : 4 éléments chacune, un seul en commun (« apple »).
// T05 générera plus tard les 13 cartes automatiquement : il suffira de remplacer ce tableau.
const CARTES = [
  ["apple", "cat", "sun", "book"],
  ["apple", "dog", "car", "house"],
];
