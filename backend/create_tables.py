from app.database import engine
from app.database import Base

from app import models


print("Création des tables...")


Base.metadata.create_all(
    bind=engine
)


print("✅ Tables créées avec succès !")