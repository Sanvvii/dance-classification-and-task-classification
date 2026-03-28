from pymongo import MongoClient
from pathlib import Path
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

MONGO_URL = "mongodb://localhost:27017/"
BASE_DIR = Path(__file__).resolve().parent
DATABASE_URL = f"sqlite:///{(BASE_DIR / 'users.db').as_posix()}"

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)
Base = declarative_base()

def get_db():
    client = MongoClient(MONGO_URL)
    db = client["dance_classifier_db"]
    return db

# Collections
def get_predictions_collection():
    return get_db()["predictions"]

def get_users_collection():
    return get_db()["users"]
