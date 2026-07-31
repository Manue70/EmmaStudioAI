from fastapi import FastAPI
from app.schemas import ProjetVideo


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

@app.post("/projects")
def creer_projet(projet: ProjetVideo):
    return {
        "message": "Projet vidéo créé avec succès 🎬",
        "projet": projet
    }