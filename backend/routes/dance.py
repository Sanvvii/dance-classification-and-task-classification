from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile
from sqlalchemy.orm import Session

from sql_auth import get_db
from sql_models import ClassificationHistory
from services.dance_predictor import predict_dance
from services.cross_predictor import validate_prediction

router = APIRouter()


@router.post("/dance/")
async def classify_dance(
    file: UploadFile = File(...),
    user_email: str | None = Form(default=None),
    db: Session = Depends(get_db),
):
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Upload must be an image file.")

    image_bytes = await file.read()
    result = predict_dance(image_bytes)

    # Cross-validate prediction
    validation = validate_prediction(image_bytes, "dance")
    
    # Add validation info to result
    result["is_valid"] = validation["is_valid"]
    result["warning"] = validation["warning"]
    result["suggested_section"] = validation["suggested_section"]

    if user_email:
        history = ClassificationHistory(
            user_email=user_email,
            category="dance",
            label=result["label"],
            confidence=float(result["confidence"]),
        )
        db.add(history)
        db.commit()

    return result
