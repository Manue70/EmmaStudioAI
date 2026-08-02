from pydantic import BaseModel
from typing import Optional


class ProjectCreate(BaseModel):

    name: str
    type: str
    style: Optional[str] = None
    duration: Optional[str] = None



class ProjectResponse(BaseModel):

    id: int
    name: str
    type: str
    style: Optional[str]
    duration: Optional[str]
    status: str
    progress: int
    script: Optional[str]
    storyboard: Optional[dict]
    voice: Optional[str]


    class Config:
        from_attributes = True