from fastapi import APIRouter, UploadFile, File
from services.costume_predictor import predict_costume

router = APIRouter()


@router.post("/costume/")
async def classify_costume(file: UploadFile = File(...)):
    image_bytes = await file.read()
    return predict_costume(image_bytes)
