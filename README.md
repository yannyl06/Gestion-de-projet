# 🎯 Dobble IT English — Appli de révision d'anglais (B1)

Application web de révision du vocabulaire **IT Hardware** en anglais, inspirée de la mécanique du jeu **Dobble**, réalisée dans le cadre du module **B2 – Gestion de projet IA (Aivancity)** avec une organisation **Scrum / Kanban**.

---

## 📌 Contexte & Objectif

Permettre à des étudiants de **B1** de réviser efficacement le vocabulaire anglais informatique de leur cours de manière ludique, rapide et autonome :

- **Mécanique Dobble vérifiée mathématiquement** : chaque paquet contient **13 cartes de 4 icônes** construites selon un plan projectif fini d'ordre 3 ($n^2 + n + 1 = 13$), garantissant **exactement 1 icône commune** entre deux cartes quelconques (78/78 paires vérifiées).
- **Révision active par 5 propositions CTA** : sous chaque carte Dobble, **5 boutons Call-to-Action** proposent 1 bonne réponse et 4 leurres choisis en priorité parmi les autres icônes visibles. Le premier joueur qui clique sur le bon mot anglais valide le point.
- **Zéro donnée personnelle conservée (RGPD by design)** : aucun compte, aucune inscription, aucun cookie de suivi, aucun stockage serveur.
- **Mobile-First & accessible** : jouable directement sur smartphone ou ordinateur (modes clair/sombre et navigation clavier supportés).

---

## ✨ Fonctionnalités actuelles

- **Plateau 3 cartes** : 1 carte centrale + 1 carte Joueur 1 (rouge) + 1 carte Joueur 2 (bleu).
- **5 boutons CTA de mots anglais** sous chaque carte joueur avec retour visuel immédiat :
  - Bonne réponse : surlignage des icônes communes, validation verte (`✓`), **+1 point**, affichage du bouton **« Manche suivante »**.
  - Mauvaise réponse : secousse, bouton barré/désactivé et possibilité de réessayer.
- **Partie en 10 manches** avec suivi des scores en direct et écran de résultat final (« Rejouer »).
- **Base de données IT Hardware (`data/`)** : **57 mots vérifiés** issus du support de cours d'anglais B1, sans doublon, répartis équitablement sur 3 niveaux (**19 Débutant**, **19 Intermédiaire**, **19 Avancé**).
- **Contrôle automatique d'intégrité (`verifierDonnees()`)** : vérifie au lancement l'unicité des identifiants, les champs requis et la règle Dobble sur toutes les paires de cartes.

---

## 🗂️ Architecture du dépôt

```text
Gestion-de-projet/
├── index.html                        # Structure sémantique de la table de jeu
├── style.css                         # Design responsive (mobile & desktop), modes clair/sombre
├── app.js                            # Moteur de jeu, génération des 5 CTA, scores & vérifications
├── donnees.js                        # Vocabulaire actif (13 mots) et paquet Dobble (13 cartes)
├── images/
│   └── LISEZMOI.md                   # Règles de nommage, formats et sources des icônes (T04)
├── data/
│   ├── README.md                     # Documentation du schéma de la base de données (T03)
│   ├── vocabulaire_it_hardware.csv   # Base tabulaire 4 colonnes : Mot (FR), Traduction (EN), Libellé complet, Niveau
│   ├── vocabulaire_it_hardware.json  # Base JSON compatible avec donnees.js et app.js
│   └── vocabulaire_it_hardware.xlsx  # Classeur Excel avec Tableaux Croisés Dynamiques, Segment et Graphique
└── README.md                         # Présentation générale du projet
```

---

## 🚀 Lancer le projet en local

Aucun serveur ni installation de dépendance n'est nécessaire (application 100 % Front-End statique HTML / CSS / JS) :

```bash
# 1. Cloner le dépôt
git clone https://github.com/yannyl06/Gestion-de-projet.git
cd Gestion-de-projet

# 2. (Si nécessaire) Basculer sur la branche de travail la plus récente
git checkout T07-propositions-mots

# 3. Ouvrir index.html directement dans votre navigateur
```

---

## 📊 Base de données du vocabulaire (`data/`)

Le vocabulaire provient directement du support de cours B1 *IT Hardware Vocabulary* (coquilles corrigées et doublons éliminés) :

| Niveau | Nombre de mots | Exemples |
| :--- | :---: | :--- |
| **Débutant** | 19 | `Laptop`, `Keyboard`, `Headset`, `Settings`, `Folder`, `Plug` |
| **Intermédiaire** | 19 | `CPU`, `RAM`, `SSD`, `HDD`, `USB-C`, `Ethernet cable`, `Reboot` |
| **Avancé** | 19 | `Motherboard`, `Heat sink`, `Capacitor`, `Transistor`, `Algorithm`, `SaaS` |
| **Total** | **57** | **4 colonnes** : `Mot (FR)` · `Traduction (EN)` · `Libellé complet` · `Niveau` |

Chaque niveau dépasse le seuil des **13 mots minimum** nécessaires pour générer un paquet complet de 13 cartes Dobble.

---

## 🛠️ Organisation Scrum / Kanban & Workflow Git

Le projet est piloté sur **Trello** en **3 sprints** avec :
- **Priorisation MoSCoW** (`MUST`, `SHOULD`, `COULD`) et estimation en tailles (`XS = 1`, `S = 2`, `M = 3`, `L = 5`, `XL = 8`).
- **Flux Kanban** : `Backlog` → `Sprint N` → `En cours (3 max)` → `Terminé` (après validation client en revue).
- **Convention Git** : **1 branche par carte Trello**, fusionnée dans `main` via Pull Request :
  - `T03-vocabulaire-anglais` : base de données IT Hardware (`CSV`, `JSON`, `Excel TCD`).
  - `T06-afficher-cartes` : plateau 3 cartes Dobble, design et dossier `images/`.
  - `T07-propositions-mots` : 5 boutons CTA de propositions de mots, validation du point et intégration du vocabulaire IT Hardware.

---

## 🗺️ Feuille de route

- [x] **T01** — Choix de la stack Web statique (HTML/CSS/JS) et initialisation du dépôt
- [x] **T03** — Préparation et vérification du vocabulaire IT Hardware (57 mots, 3 niveaux)
- [x] **T06** — Affichage du plateau de cartes Dobble responsive
- [x] **T07** — 5 boutons CTA de propositions de mots et validation des points
- [ ] **T04** — Ajout des icônes définitives libres de droits dans `images/`
- [ ] **T05** — Générateur automatique de cartes Dobble pour n'importe quelle liste de 13 mots
- [ ] **T09** — Écran d'accueil et règles rapides (« Comment jouer »)
- [ ] **T10** — Sélecteur de niveau (`Débutant` / `Intermédiaire` / `Avancé`) sur les 57 mots
- [ ] **T12** — Tests utilisateurs avec des étudiants B1 sur téléphone
- [ ] **T13** — Corrections prioritaires, mise en ligne (GitHub Pages) et soutenance finale

---

## 👥 Équipe projet (B2 – Aivancity)

- **Product Owner** : *(à compléter)*
- **Scrum Master (Chef de projet IA)** : *(à compléter)*
- **Développeurs** : *(à compléter)*
- **Lien de l'application déployée** : *(à compléter lors de la mise en ligne GitHub Pages)*
