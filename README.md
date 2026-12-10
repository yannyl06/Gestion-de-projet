# 🎯 Dobble IT English — Appli de révision d'anglais (B1)

Application web de révision du vocabulaire **IT Hardware** en anglais, inspirée de la mécanique du jeu **Dobble**, réalisée dans le cadre du module **B2 – Gestion de projet IA (Aivancity)** avec une organisation hybride **Scrum / Kanban**.

---

## 📌 Contexte & Objectif

Permettre à des étudiants de **B1** de réviser efficacement le vocabulaire anglais informatique de leur cours de manière ludique, rapide et autonome :

- **Mécanique Dobble vérifiée mathématiquement** :
  - **Par niveau (4 icônes / carte)** : 3 paquets de **13 cartes de 4 icônes** (plan projectif fini d'ordre 3 : $3^2 + 3 + 1 = 13$), garantissant **exactement 1 icône commune** entre deux cartes quelconques.
  - **Mode complet (8 icônes / carte)** : 1 grand paquet de **57 cartes de 8 icônes** (plan projectif fini d'ordre 7 : $7^2 + 7 + 1 = 57$) couvrant les 3 niveaux.
- **Révision active par 5 propositions CTA** : sous chaque carte Dobble, **5 boutons Call-to-Action** proposent 1 bonne réponse et 4 leurres choisis en priorité parmi les autres icônes visibles. Le premier joueur qui sélectionne le bon mot anglais valide le point.
- **Zéro donnée personnelle conservée (RGPD by design)** : aucun compte, aucune inscription, aucun cookie de suivi, aucun stockage serveur.
- **Mobile-First & accessible** : jouable directement sur smartphone ou ordinateur (modes clair/sombre et navigation clavier supportés).

---

## 🗂️ Architecture du projet

### Sur la branche `main` (modélisation des cartes & icônes)
```text
Gestion-de-projet/
├── cartes/
│   ├── generer_paquets_4_icones.py   # Générateur des 3 paquets de 13 cartes (4 icônes/carte)
│   ├── cartes_4icones.json           # Paquets de 13 cartes par niveau (Débutant, Intermédiaire, Avancé)
│   ├── generer_paquet_57.py          # Générateur du paquet complet de 57 cartes (8 icônes/carte)
│   ├── cartes57_par_niveau.json      # Paquet complet de 57 cartes classées par niveau
│   ├── palette13.html / .png         # Aperçu visuel des paquets de 13 cartes
│   └── palette57_niveaux.html / .png # Aperçu visuel du paquet de 57 cartes
├── icones/                           # 57 icônes IT Hardware redessinées au même style
└── README.md                         # Documentation du projet
```

### Sur la branche `T08-deroulement-partie` (jeu complet, prêt à fusionner)
```text
Gestion-de-projet/
├── index.html                  # Accueil, plateau 3 cartes, fin de partie
├── css/style.css               # Design blanc épuré (téléphone et ordinateur)
├── js/
│   ├── reglages.js             # Réglages modifiables : niveaux, manches, chrono, pénalité, propositions
│   ├── donnees.js              # GÉNÉRÉ : 57 mots reliés aux icônes + 3 paquets de 13 cartes
│   └── app.js                  # Déroulement du jeu
├── outils/generer_donnees.py   # Génère js/donnees.js depuis data/, cartes/ et icones/ (avec vérifications)
├── data/                       # Vocabulaire IT Hardware (T03)
├── cartes/                     # Paquets Dobble (T05)
└── icones/                     # 57 icônes (T04)
```

Déroulement d'une partie : accueil (pseudos temporaires, niveau, 5/10/15 manches) → manches de **15 s** où chaque joueur choisit le bon mot parmi **5 propositions** (une erreur bloque **2 s**) → fin avec le gagnant, le récapitulatif des manches, « Revanche » ou « Changer de joueurs ». Tous les réglages sont dans `js/reglages.js`.

### Sur les branches fonctionnelles en cours d'intégration
- **`T03-vocabulaire-anglais`** (`data/`) :
  - `vocabulaire_it_hardware.csv` : base de données 4 colonnes (`Mot (FR)`, `Traduction (EN)`, `Libellé complet`, `Niveau`).
  - `vocabulaire_it_hardware.json` : base JSON compatible avec le moteur web (`id`, `mot`, `libelle`, `traduction`, `niveau`, `image`, `emoji`).
  - `vocabulaire_it_hardware.xlsx` : classeur Excel avec Tableaux Croisés Dynamiques, Segment « Niveau » et Graphique.
- **`T06-afficher-cartes`** : interface web du plateau 3 cartes Dobble (`index.html`, `style.css`, `app.js`, `donnees.js`, `images/LISEZMOI.md`).
- **`T07-propositions-mots`** : intégration des **5 boutons CTA de propositions de mots** sous chaque carte Dobble, validation des points au clic, bouton « Manche suivante » conditionnel et base `data/`.

---

## 📊 Base de données du vocabulaire (`IT Hardware Vocabulary`)

Les **57 termes** proviennent directement du support de cours d'anglais B1 (coquilles corrigées, 0 doublon) :

| Niveau | Nombre de mots | Exemples |
| :--- | :---: | :--- |
| **Débutant** | 19 | `Laptop`, `Keyboard`, `Headset`, `Settings`, `Folder`, `Plug` |
| **Intermédiaire** | 19 | `CPU`, `RAM`, `SSD`, `HDD`, `USB-C`, `Ethernet cable`, `Reboot` |
| **Avancé** | 19 | `Motherboard`, `Heat sink`, `Capacitor`, `Transistor`, `Algorithm`, `SaaS` |
| **Total** | **57** | **4 colonnes** : `Mot (FR)` · `Traduction (EN)` · `Libellé complet` · `Niveau` |

---

## 🚀 Lancer le projet en local

### 1. Tester le jeu web (100 % Front-End statique, sans serveur)
```bash
git clone https://github.com/yannyl06/Gestion-de-projet.git
cd Gestion-de-projet
git checkout T08-deroulement-partie
# Ouvrir ensuite index.html directement dans votre navigateur
```

Après une modification de `data/`, `cartes/` ou `icones/`, régénérer les données du jeu :
```bash
python outils/generer_donnees.py
```

### 2. Régénérer ou visualiser les paquets Dobble (Python)
```bash
# Depuis la branche main
python cartes/generer_paquets_4_icones.py
python cartes/generer_paquet_57.py
# Ouvrir cartes/palette13.html ou cartes/palette57_niveaux.html dans le navigateur
```

---

## 🛠️ Gestion de projet (Scrum / Kanban & Git)

Le suivi est réalisé sur **Trello** sur **3 sprints** :
- **Priorisation MoSCoW** (`MUST`, `SHOULD`, `COULD`) et estimations en tailles (`XS = 1`, `S = 2`, `M = 3`, `L = 5`, `XL = 8`).
- **Flux Kanban** : `Backlog` → `Sprint N` → `En cours (3 max)` → `Terminé` (validé en revue client).
- **Workflow Git** : **1 branche par carte Trello** (`T03-...`, `T05-...`, `T06-...`, `T07-...`), revue et fusion sur `main` via Pull Request.

---

## 🗺️ Feuille de route

- [x] **T01** — Choix de la stack Web statique (HTML/CSS/JS) et création du dépôt GitHub
- [x] **T03** — Base de données IT Hardware vérifiée (57 mots, 3 niveaux : CSV, JSON, Excel TCD)
- [x] **T04 / T05** — Création des 57 icônes harmonisées (`icones/`) et génération mathématique des paquets Dobble (`cartes/`)
- [x] **T06** — Affichage du plateau de 3 cartes Dobble responsive
- [x] **T07** — 5 boutons CTA de propositions de mots sous les cartes et validation du point
- [x] **T08 / T09** — Déroulement d'une partie (accueil, chrono 15 s, pénalité, fin, revanche), règles rapides et liaison des 57 icônes *(branche `T08-deroulement-partie`, pull request en revue)*
- [x] **T10** — Sélecteur de niveau (`Débutant` / `Intermédiaire` / `Avancé`) branché sur les paquets `cartes/` *(même pull request, à valider)*
- [ ] **T12** — Tests utilisateurs avec des étudiants B1 sur téléphone
- [ ] **T13** — Corrections prioritaires, déploiement en ligne (GitHub Pages) et soutenance finale

---

## 👥 Équipe projet (B2 – Aivancity)

- **Product Owner** : *(à compléter)*
- **Scrum Master (Chef de projet IA)** : *(à compléter)*
- **Développeurs** : *(à compléter)*
- **Lien de l'application déployée** : *(à compléter lors de la mise en ligne)*
