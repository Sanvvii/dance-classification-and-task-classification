from datetime import datetime, timedelta
from jose import jwt
from passlib.context import CryptContext

SECRET_KEY = "SECRET123"   # for demo (change in real app)
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# demo user (replace with DB later)
FAKE_USER = {
    "email": "user@email.com",
    "password": "$2b$12$C1Z0QJ2wQ9M5KZz5zZr6Lez7xZ1J1yH8ZyUuZKQ4G5wq1K6Jr8rCu"  
}
# password = "123456"

def verify_password(plain, hashed):
    return pwd_context.verify(plain, hashed)

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
