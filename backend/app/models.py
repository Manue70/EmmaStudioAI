from sqlalchemy import Column, Integer, String, Text, DateTime, JSON
from sqlalchemy.sql import func

from .database import Base



class Project(Base):

    __tablename__ = "projects"


    id = Column(
        Integer,
        primary_key=True,
        index=True
    )


    name = Column(
        String(255),
        nullable=False
    )


    type = Column(
        String(100),
        nullable=False
    )


    style = Column(
        String(100)
    )


    duration = Column(
        String(50)
    )


    status = Column(
        String(100),
        default="Création"
    )


    progress = Column(
        Integer,
        default=0
    )


    script = Column(
        Text,
        nullable=True
    )


    storyboard = Column(
        JSON,
        nullable=True
    )


    voice = Column(
        String(100),
        nullable=True
    )


    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )