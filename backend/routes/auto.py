import logging

from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile
from sqlalchemy.orm import Session

from sql_auth import get_db
from sql_models import ClassificationHistory
from services.dance_predictor import predict_dance
from services.mudra_predictor import (
    MudraInvalidImageError,
    MudraModelLoadError,
    MudraPredictionError,
    predict_mudra,
)
from services.posture_predictor import predict_posture

router = APIRouter()
logger = logging.getLogger(__name__)


@router.post("/predict/auto")
async def auto_classify(
    file: UploadFile = File(...),
    user_email: str | None = Form(default=None),
    db: Session = Depends(get_db),
):
    """
    Auto-classify an image into dance, mudra, or posture.
    Runs all three models and returns the result with highest confidence.
    """
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Upload must be an image file.")

    image_bytes = await file.read()
    
    results = {}
    
    # Get predictions from all three models
    try:
        dance_result = predict_dance(image_bytes)
        results["dance"] = {
            "label": dance_result["label"],
            "confidence": dance_result["confidence"]
        }
    except Exception as e:
        logger.warning(f"Dance prediction failed: {e}")
        results["dance"] = {"error": str(e)}
    
    try:
        mudra_result = predict_mudra(image_bytes)
        results["mudra"] = {
            "label": mudra_result["label"],
            "confidence": mudra_result["confidence"],
            "meaning": mudra_result.get("meaning")
        }
    except Exception as e:
        logger.warning(f"Mudra prediction failed: {e}")
        results["mudra"] = {"error": str(e)}
    
    try:
        posture_result = predict_posture(image_bytes)
        results["posture"] = {
            "label": posture_result["label"],
            "confidence": posture_result["confidence"]
        }
    except Exception as e:
        logger.warning(f"Posture prediction failed: {e}")
        results["posture"] = {"error": str(e)}
    
    # Find the prediction with highest confidence (ignoring errors)
    best_section = None
    best_confidence = 0
    best_result = None
    
    for section, pred in results.items():
        if "error" not in pred and pred.get("confidence", 0) > best_confidence:
            best_confidence = pred["confidence"]
            best_section = section
            best_result = pred
    
    if not best_result:
        raise HTTPException(
            status_code=500,
            detail="Unable to classify image. Please try a clearer image."
        )
    
    # Determine display label based on detected type
    detected_type = best_section
    detected_label = best_result.get("label", "Unknown")
    confidence = best_result.get("confidence", 0)
    
    # Build response
    response = {
        "detected_type": detected_type,
        "label": detected_label,
        "confidence": confidence,
        "all_predictions": {
            section: {
                "label": pred.get("label", "N/A"),
                "confidence": pred.get("confidence", 0)
            }
            for section, pred in results.items()
            if "error" not in pred
        },
        "message": f"Detected as {detected_type}: {detected_label}"
    }
    
    # Add meaning if available (for mudra)
    if "meaning" in best_result:
        response["meaning"] = best_result["meaning"]
    
    # Save to history if user is logged in
    if user_email:
        try:
            history = ClassificationHistory(
                user_email=user_email,
                category=detected_type,
                label=detected_label,
                confidence=float(confidence),
            )
            db.add(history)
            db.commit()
        except Exception as exc:
            db.rollback()
            logger.exception("Failed to store auto-classification history")
            # Don't fail the request, just log the error
    
    return response

