import json
from pathlib import Path


DATA_FILE = Path("data/projects.json")


def charger_projets():
    if not DATA_FILE.exists():
        return []

    with open(DATA_FILE, "r", encoding="utf-8") as fichier:
        return json.load(fichier)


def sauvegarder_projets(projets):
    with open(DATA_FILE, "w", encoding="utf-8") as fichier:
        json.dump(
            projets,
            fichier,
            indent=4,
            ensure_ascii=False
        )