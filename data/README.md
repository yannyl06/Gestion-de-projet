# Base de données — Vocabulaire IT Hardware (T03)

Base de vocabulaire vérifiée à partir du support de cours d'anglais B1 (*IT Hardware Vocabulary*), préparée pour le jeu Dobble de révision.

## Contenu du dossier

| Fichier | Usage |
| :--- | :--- |
| `vocabulaire_it_hardware.csv` | Source tabulaire principale (UTF-8, séparateur `,`), 3 colonnes : `Mots`, `Traduction`, `Niveau`. |
| `vocabulaire_it_hardware.json` | Format directement compatible avec `donnees.js` (`id`, `mot`, `libelle`, `traduction`, `niveau`, `image`, `emoji`). |
| `vocabulaire_it_hardware.xlsx` | Classeur Excel avec Tableau structuré, Tableaux Croisés Dynamiques, Segment « Niveau » et Graphique. |

## Répartition vérifiée

- **Total** : **57 mots uniques** (0 doublon)
- **Débutant** (`debutant`) : 19 mots
- **Intermédiaire** (`intermediaire`) : 19 mots
- **Avancé** (`avance`) : 19 mots

Chaque niveau contient au moins **13 mots**, permettant de générer un paquet Dobble complet (13 cartes de 4 éléments, exactement 1 élément commun par paire).

## Schéma JSON (`vocabulaire_it_hardware.json`)

- `id` : identifiant unique en minuscules sans espace ni accent (sert aussi de nom de fichier image pour `T04`, ex. `images/laptop.webp`).
- `mot` : réponse anglaise attendue en jeu.
- `libelle` : intitulé complet issu de la fiche de cours B1.
- `traduction` : traduction française (aide et accessibilité).
- `niveau` : `"debutant"`, `"intermediaire"` ou `"avance"`.
- `image` : chemin relatif dans `images/` (`null` en attente de `T04`).
- `emoji` : icône provisoire utilisée tant que l'image manque.
