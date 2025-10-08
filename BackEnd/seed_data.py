import asyncio
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.core.settings import settings
from your_project.app.models import YourModel # You need to import your model

async def insert_initial_data():
    """
    Inserts initial data into the database.
    """
    engine = create_engine(settings.database_url)
    Session = sessionmaker(bind=engine)
    session = Session()

    try:
        # Create a list of objects you want to insert
        initial_users = [
            # Replace 'YourModel' and the attributes with your actual model
            FashionLab(username="admin", email="guevarasimon314@gmail.com", is_admin=True),
            FashionLab(username="user1", email="guevarasimon314@gmail.com")
        ]
        
        # Add the objects to the session
        session.add_all(initial_users)
        
        # Commit the changes to the database
        session.commit()
        print("Data successfully inserted.")
        
    except Exception as e:
        session.rollback()
        print(f"Error inserting data: {e}")
    finally:
        session.close()

if __name__ == "__main__":
    asyncio.run(insert_initial_data())