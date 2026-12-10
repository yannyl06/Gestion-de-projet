# Gestion-de-projet

Appli de révision d'anglais pour les B1, inspirée du Dobble. Trois cartes s'affichent : une grande carte au milieu, et une carte pour chacun des deux joueurs. Chaque carte de joueur a exactement une image en commun avec la carte du milieu : le premier qui écrit son nom en anglais gagne la manche. Une partie dure 10 manches. Projet du cours B2 Gestion de projets de développement IA (Aivancity).

## Lancer l'appli

Ouvrir `index.html` dans un navigateur, sur ordinateur ou sur téléphone. Rien à installer.

## Organisation des fichiers

```
index.html        la structure de la page
style.css         le design (couleurs, cartes, mode sombre, téléphone et ordinateur)
app.js            tirage des cartes, affichage, réponses, scores, vérification des données
donnees.js        le vocabulaire (mots, traductions, niveaux, images), le paquet de cartes, les réglages
images/           une image par mot
```

## Ajouter un mot et son image

1. Mettre l'image dans `images/`, nommée comme le mot anglais en minuscules : `images/apple.webp`.
   Image carrée, 256 x 256 pixels conseillés, en PNG, JPEG ou WebP, libre de droits ou créée par nous.
2. Ajouter une ligne dans `VOCABULAIRE`, dans `donnees.js` :

   ```js
   { id: "apple", mot: "apple", traduction: "pomme", niveau: "debutant", image: "images/apple.webp", emoji: "🍎" },
   ```

   `niveau` vaut `"debutant"`, `"intermediaire"` ou `"avance"`. Tant que `image` vaut `null`, l'appli affiche l'emoji provisoire.
3. Ouvrir `index.html` : si une ligne est mal écrite ou si une image est introuvable, un encadré orange l'indique en haut de la page.

## Les cartes

`CARTES` (dans `donnees.js`) contient un paquet de 13 cartes de 4 éléments, construit à partir de 13 mots : deux cartes quelconques ont toujours exactement un élément en commun. À chaque manche, l'appli tire 3 cartes au hasard (le milieu, le Joueur 1, le Joueur 2). Si une carte est mal écrite, l'encadré en haut de la page l'indique. La tâche T05 pourra générer ce paquet automatiquement pour d'autres listes de 13 mots.

## Règles de l'équipe

- Une tâche Trello = une branche nommée par son numéro (ex. `T06-afficher-cartes`) et un commit qui commence par ce numéro.
- Une tâche passe dans « Terminé » sur Trello quand un autre membre l'a testée sur son téléphone et que sa pull request est fusionnée.
