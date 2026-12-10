"""Génère js/donnees.js à partir des sources de l'équipe.

Sources :
  data/vocabulaire_it_hardware.csv   (T03, Mélaine) : mots FR / EN, libellé, niveau
  data/vocabulaire_it_hardware.json  (T03, Mélaine) : id et emoji de secours
  cartes/cartes_4icones.json         (T05, Yann)    : 3 paquets de 13 cartes de 4 icônes
  icones/*.jpg                       (T04, Yann)    : 57 icônes

Lancer depuis la racine du dépôt :
  python outils/generer_donnees.py

Le script vérifie tout avant d'écrire (57 mots, une icône par mot, 13 cartes de 4 icônes par
niveau, exactement une icône commune entre deux cartes) et s'arrête au premier problème.
"""

import csv
import itertools
import json
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent

# Les ids de la base de Mélaine et les noms des icônes de Yann diffèrent pour 19 mots.
# Les paquets de cartes utilisent les noms des icônes : c'est donc eux qui servent d'id.
ID_ICONE = {
    "blue-light-filter": "bluelight",
    "boolean-operations": "boolean",
    "copy-paste": "copypaste",
    "data-centre": "datacentre",
    "debugging": "debug",
    "dot-com": "dotcom",
    "ethernet-cable": "ethcable",
    "ethernet-port": "ethport",
    "flash-drive": "flash",
    "heat-sink": "heatsink",
    "it-technician": "technician",
    "micro-usb": "usbmicro",
    "number-pad": "numpad",
    "power-button": "powerbutton",
    "power-cable": "powercable",
    "power-socket": "socket",
    "right-click": "rightclick",
    "social-media": "social",
    "usb-c": "usbc",
}

NIVEAUX = {"Débutant": "debutant", "Intermédiaire": "intermediaire", "Avancé": "avance"}


def erreur(message):
    raise SystemExit(f"ERREUR : {message}")


def lire_vocabulaire():
    lignes = list(csv.DictReader(open(RACINE / "data/vocabulaire_it_hardware.csv", encoding="utf-8")))
    entrees = json.load(open(RACINE / "data/vocabulaire_it_hardware.json", encoding="utf-8"))
    if len(lignes) != len(entrees):
        erreur("le CSV et le JSON n'ont pas le même nombre de mots")

    vocabulaire = []
    for ligne, entree in zip(lignes, entrees):
        if ligne["Mot (FR)"] != entree["traduction"]:
            erreur(f"CSV et JSON ne sont pas dans le même ordre ({ligne['Mot (FR)']})")
        identifiant = ID_ICONE.get(entree["id"], entree["id"])
        image = f"icones/{identifiant}.jpg"
        if not (RACINE / image).exists():
            erreur(f"icône introuvable pour « {entree['id']} » : {image}")
        vocabulaire.append({
            "id": identifiant,
            "mot": ligne["Traduction (EN)"],
            "libelle": ligne["Libellé complet"],
            "traduction": ligne["Mot (FR)"],
            "niveau": NIVEAUX[ligne["Niveau"]],
            "image": image,
            "emoji": entree.get("emoji") or "❓",
        })

    ids = [e["id"] for e in vocabulaire]
    if len(set(ids)) != len(ids):
        erreur("un id est en double dans le vocabulaire")
    return vocabulaire


def lire_paquets(vocabulaire):
    par_id = {e["id"]: e for e in vocabulaire}
    source = json.load(open(RACINE / "cartes/cartes_4icones.json", encoding="utf-8"))
    paquets = {}
    for nom, niveau in NIVEAUX.items():
        cartes = source[nom]["cartes"]
        if len(cartes) != 13 or any(len(set(c)) != 4 for c in cartes):
            erreur(f"le paquet {nom} doit contenir 13 cartes de 4 icônes différentes")
        for carte in cartes:
            for identifiant in carte:
                if identifiant not in par_id:
                    erreur(f"paquet {nom} : « {identifiant} » n'est pas dans le vocabulaire")
                if par_id[identifiant]["niveau"] != niveau:
                    erreur(f"paquet {nom} : « {identifiant} » n'est pas de ce niveau")
        for a, b in itertools.combinations(cartes, 2):
            if len(set(a) & set(b)) != 1:
                erreur(f"paquet {nom} : deux cartes n'ont pas exactement une icône commune")
        paquets[niveau] = cartes
    return paquets


def ecrire(vocabulaire, paquets):
    largeurs = {cle: max(len(json.dumps(e[cle], ensure_ascii=False)) for e in vocabulaire)
                for cle in ("id", "mot", "traduction", "niveau")}

    def ligne(e):
        morceaux = []
        for cle in ("id", "mot", "traduction", "niveau"):
            valeur = json.dumps(e[cle], ensure_ascii=False) + ","
            morceaux.append(f"{cle}: {valeur:<{largeurs[cle] + 1}}")
        morceaux.append(f"image: {json.dumps(e['image'])}, emoji: {json.dumps(e['emoji'], ensure_ascii=False)},")
        morceaux.append(f"libelle: {json.dumps(e['libelle'], ensure_ascii=False)}")
        return "  { " + " ".join(morceaux) + " },"

    sortie = [
        "// ===== Données du jeu : FICHIER GÉNÉRÉ, ne pas modifier à la main =====",
        "// Pour changer un mot, une icône ou un paquet : modifier data/ (vocabulaire),",
        "// cartes/ (paquets) ou icones/, puis lancer : python outils/generer_donnees.py",
        "",
        "const VOCABULAIRE = [",
        *[ligne(e) for e in vocabulaire],
        "];",
        "",
        "// 13 cartes de 4 icônes par niveau : deux cartes ont toujours exactement une icône en commun.",
        "const PAQUETS = {",
    ]
    for niveau, cartes in paquets.items():
        sortie.append(f"  {niveau}: [")
        sortie += [f"    {json.dumps(c)}," for c in cartes]
        sortie.append("  ],")
    sortie.append("};")
    (RACINE / "js").mkdir(exist_ok=True)
    (RACINE / "js/donnees.js").write_text("\n".join(sortie) + "\n", encoding="utf-8")


if __name__ == "__main__":
    vocabulaire = lire_vocabulaire()
    paquets = lire_paquets(vocabulaire)
    ecrire(vocabulaire, paquets)
    print(f"js/donnees.js généré : {len(vocabulaire)} mots, "
          + ", ".join(f"{n} {len(c)} cartes" for n, c in paquets.items()))
