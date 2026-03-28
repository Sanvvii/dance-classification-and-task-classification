from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import Base, engine
from routes import auto, dance, mudra, posture, costume
from sql_auth import router as auth_router

app = FastAPI()

Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auto.router)
app.include_router(dance.router)
app.include_router(mudra.router)
app.include_router(posture.router)
app.include_router(costume.router)
app.include_router(auth_router)

@app.get("/")
def root():
    return {"message": "Dance Classification API Running"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
