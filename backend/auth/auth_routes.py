from fastapi import APIRouter, HTTPException
from passlib.context import CryptContext
from datetime import datetime

from ..database import get_users_collection
from .users import UserCreate, UserLogin, user_helper

router = APIRouter(prefix="/auth", tags=["Authentication"])

pwd_context = CryptContext(schemes=["pbkdf2_sha256"], deprecated="auto")

@router.post("/signup")
def signup(user: UserCreate):
    users_collection = get_users_collection()
    # Check if user already exists
    existing_user = users_collection.find_one({"email": user.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="User already exists")

    # Hash password
    hashed_password = pwd_context.hash(user.password)

    # Create user document
    user_doc = {
        "name": user.name,
        "email": user.email,
        "password": hashed_password,
        "createdAt": datetime.utcnow()
    }

    # Insert into database
    result = users_collection.insert_one(user_doc)
    user_doc["_id"] = result.inserted_id

    return {"message": "User created successfully", "user": user_helper(user_doc)}

@router.post("/login")
def login(user: UserLogin):
    users_collection = get_users_collection()
    # Find user by email
    db_user = users_collection.find_one({"email": user.email})
    if not db_user:
        raise HTTPException(status_code=400, detail="Invalid credentials")

    # Verify password
    if not pwd_context.verify(user.password, db_user["password"]):
        raise HTTPException(status_code=400, detail="Invalid credentials")

    return {"message": "Login successful", "user": user_helper(db_user)}
