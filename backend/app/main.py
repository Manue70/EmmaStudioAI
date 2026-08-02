from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session

from app.models import Project

from app.database import get_db
from app import models
from app.schemas import ProjectCreate, ProjectResponse
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI(
    title="Emma Studio AI",
    description="Assistant intelligent de création vidéo",
    version="0.1.0"
)

app.add_middleware(

    CORSMiddleware,

    allow_origins=[
        "http://localhost:5173"
    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],

)

@app.get("/projects")
def liste_projets(
    db: Session = Depends(get_db)
):

    projects = db.query(Project).all()

    return projects

@app.get("/")
def accueil():

    return {
        "message": "Bonjour, je suis Emma Studio AI 🤖",
        "version": "0.1.0"
    }


@app.get("/projects/{project_id}")
def obtenir_projet(
        project_id: int,
        db: Session = Depends(get_db)
    ):

        project = db.query(Project).filter(
            Project.id == project_id
        ).first()


        if not project:

            return {
                "message": "Projet introuvable"
            }


        return project



@app.post(
    "/projects",
    response_model=ProjectResponse
)
def creer_projet(
    project: ProjectCreate,
    db: Session = Depends(get_db)
):

    nouveau_projet = models.Project(

        name=project.name,

        type=project.type,

        style=project.style,

        duration=project.duration

    )


    db.add(nouveau_projet)

    db.commit()

    db.refresh(nouveau_projet)


    return nouveau_projet

@app.put("/projects/{project_id}/script")
def sauvegarder_script(
    project_id: int,
    data: dict,
    db: Session = Depends(get_db)
):

    project = db.query(Project).filter(
        Project.id == project_id
    ).first()


    if not project:

        return {
            "message": "Projet introuvable"
        }


    project.script = data["script"]


    db.commit()

    db.refresh(project)


    return {
        "message": "Script sauvegardé 🐉",
        "script": project.script
    }


@app.put("/projects/{project_id}/voice")
def sauvegarder_voice(
    project_id: int,
    data: dict,
    db: Session = Depends(get_db)
):
    print("DATA RECUE :", data)

    project = db.query(Project).filter(
        Project.id == project_id
    ).first()


    if not project:

        return {
            "message": "Projet introuvable"
        }


    project.voice = data["voice"]["voice"]


    db.commit()

    db.refresh(project)


    return {
        "message": "Voix sauvegardée 🐉",
        "voice": project.voice
    }

@app.put("/projects/{project_id}/storyboard")
def sauvegarder_storyboard(
    project_id:int,
    data:dict,
    db:Session=Depends(get_db)
):

    project = db.query(Project).filter(
        Project.id == project_id
    ).first()


    if not project:

        return {
            "message":"Projet introuvable"
        }


    project.storyboard = data["storyboard"]


    db.commit()

    db.refresh(project)


    return {
        "message":"Storyboard sauvegardé 🐉",
        "storyboard":project.storyboard
    }

@app.delete("/projects/{project_id}")
def supprimer_projet(project_id: int):

    from app.database import SessionLocal
    from app.models import Project


    db = SessionLocal()


    project = db.query(Project).filter(
        Project.id == project_id
    ).first()


    if not project:

        return {
            "message": "Projet introuvable"
        }


    db.delete(project)

    db.commit()


    return {
        "message": "Projet supprimé avec succès"
    }