import logging

from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile
from sqlalchemy.orm import Session

from sql_auth import get_db
from sql_models import ClassificationHistory
from services.mudra_predictor import (
    MudraInvalidImageError,
    MudraModelLoadError,
    MudraPredictionError,
    predict_mudra,
)
from services.cross_predictor import validate_prediction

router = APIRouter()
logger = logging.getLogger(__name__)


@router.post("/predict/mudra")
async def classify_mudra(
    file: UploadFile = File(...),
    user_email: str | None = Form(default=None),
    db: Session = Depends(get_db),
):
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Upload must be an image file.")

    image_bytes = await file.read()
    try:
        result = predict_mudra(image_bytes)
    except MudraInvalidImageError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except MudraModelLoadError as exc:
        logger.exception("Mudra model initialization error")
        raise HTTPException(status_code=500, detail=str(exc)) from exc
    except MudraPredictionError as exc:
        logger.exception("Mudra prediction error")
        raise HTTPException(status_code=500, detail=str(exc)) from exc
    except Exception as exc:
        logger.exception("Unexpected mudra classification error")
        raise HTTPException(status_code=500, detail=f"Internal server error: {exc}") from exc

    # Cross-validate prediction
    validation = validate_prediction(image_bytes, "mudra")
    
    # Add validation info to result
    result["is_valid"] = validation["is_valid"]
    result["warning"] = validation["warning"]
    result["suggested_section"] = validation["suggested_section"]

    if user_email:
        try:
            history = ClassificationHistory(
                user_email=user_email,
                category="mudra",
                label=result["label"],
                confidence=float(result["confidence"]),
            )
            db.add(history)
            db.commit()
        except Exception as exc:
            db.rollback()
            logger.exception("Failed to store mudra classification history")
            raise HTTPException(
                status_code=500,
                detail=f"Prediction succeeded but saving history failed: {exc}",
            ) from exc

    return result
