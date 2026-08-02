from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from dotenv import load_dotenv
import os


# Chargement du fichier .env
load_dotenv()


# Récupération de l'URL PostgreSQL
DATABASE_URL = os.getenv("DATABASE_URL")


# Création de la connexion
engine = create_engine(
    DATABASE_URL,
    echo=True
)


# Création des sessions
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)


# Base utilisée par les modèles SQLAlchemy
Base = declarative_base()



# Dépendance FastAPI pour obtenir une session DB
def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()