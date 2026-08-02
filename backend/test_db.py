from app.database import engine
from sqlalchemy import text


try:

    with engine.connect() as connection:

        result = connection.execute(
            text("SELECT version();")
        )

        version = result.fetchone()

        print("✅ Connexion PostgreSQL réussie !")
        print(version[0])


except Exception as e:

    print("❌ Erreur de connexion")
    print(e)