from pydantic import BaseModel


class ProjetVideo(BaseModel):
    titre: str
    plateforme: str
    duree: int