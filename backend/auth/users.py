from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime


# ---------- Pydantic Models ----------

class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: str
    name: str
    email: EmailStr
    createdAt: datetime


# ---------- MongoDB Helper ----------

def user_helper(user) -> dict:
    return {
        "id": str(user["_id"]),
        "name": user["name"],
        "email": user["email"],
        "createdAt": user["createdAt"]
    }
