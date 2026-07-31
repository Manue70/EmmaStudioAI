from fastapi import FastAPI
from app.schemas import ProjetVideo
from app.database import projets


app = FastAPI(
    title="Emma Studio AI",
    description="Assistant intelligent de création vidéo",
    version="0.1.0"
)


@app.get("/")
def accueil():
    return {
        "message": "Bonjour, je suis Emma Studio AI 🤖",
        "version": "0.1.0"
    }

@app.get("/projects")
def liste_projets():
    return {
        "projets": projets
    }

@app.post("/projects")
def creer_projet(projet: ProjetVideo):
    projets.append(projet)

    return {
        "message": "Projet vidéo créé avec succès 🎬",
        "projet": projet
    }

