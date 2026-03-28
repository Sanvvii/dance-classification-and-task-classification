"""
Cross-prediction validation service.
Checks if an image might belong to a different category (dance, mudra, posture).
"""

from .dance_predictor import predict_dance
from .mudra_predictor import predict_mudra
from .posture_predictor import predict_posture

# Confidence thresholds - made stricter
MIN_CONFIDENCE_THRESHOLD = 25.0  # Below this, show "unable to classify"
DIFFERENCE_THRESHOLD = 5.0  # If another model's prediction is higher by this margin, suggest the correct section
# New: If current model's confidence is not the highest among all models, warn more aggressively
SAME_CATEGORY_BONUS = 10.0  # Bonus confidence if another model also predicts same/similar label

SECTION_NAMES = {
    "dance": "Dance Classification",
    "mudra": "Mudra Classification", 
    "posture": "Posture Classification"
}

def get_all_predictions(image_bytes):
    """
    Get predictions from all three models.
    Returns a dictionary with all prediction results.
    """
    results = {}
    
    try:
        dance_result = predict_dance(image_bytes)
        results["dance"] = {
            "label": dance_result["label"],
            "confidence": dance_result["confidence"],
            "section": "dance"
        }
    except Exception as e:
        results["dance"] = {"error": str(e), "section": "dance"}
    
    try:
        mudra_result = predict_mudra(image_bytes)
        results["mudra"] = {
            "label": mudra_result["label"],
            "confidence": mudra_result["confidence"],
            "section": "mudra"
        }
    except Exception as e:
        results["mudra"] = {"error": str(e), "section": "mudra"}
    
    try:
        posture_result = predict_posture(image_bytes)
        results["posture"] = {
            "label": posture_result["label"],
            "confidence": posture_result["confidence"],
            "section": "posture"
        }
    except Exception as e:
        results["posture"] = {"error": str(e), "section": "posture"}
    
    return results


def validate_prediction(image_bytes, current_section):
    """
    Validate if the prediction is appropriate for the current section.
    Returns:
        - is_valid: Boolean indicating if prediction is valid
        - warning: Warning message if section seems wrong
        - suggested_section: The suggested section if applicable
    """
    all_predictions = get_all_predictions(image_bytes)
    
    # Get current section prediction
    current_pred = all_predictions.get(current_section, {})
    
    # Check if there's an error with current model
    if "error" in current_pred:
        return {
            "is_valid": False,
            "warning": "Unable to process image. Please try a clearer image.",
            "suggested_section": None,
            "all_predictions": all_predictions
        }
    
    current_confidence = current_pred.get("confidence", 0)
    
    # Check 1: Low confidence overall
    if current_confidence < MIN_CONFIDENCE_THRESHOLD:
        # Find which model has the highest confidence
        max_conf = 0
        best_section = None
        for section, pred in all_predictions.items():
            if "error" not in pred and pred.get("confidence", 0) > max_conf:
                max_conf = pred["confidence"]
                best_section = section
        
        if best_section and best_section != current_section:
            return {
                "is_valid": False,
                "warning": f"Low confidence ({current_confidence}%). This appears to be a {all_predictions[best_section]['label']} - please try the {best_section} section",
                "suggested_section": best_section,
                "all_predictions": all_predictions
            }
        else:
            return {
                "is_valid": False,
                "warning": f"Unable to classify - low confidence ({current_confidence}%). Please try a clearer image of a dance form, mudra, or posture.",
                "suggested_section": None,
                "all_predictions": all_predictions
            }
    
    # Check 2: Another model has significantly higher confidence
    current_conf = current_pred.get("confidence", 0)
    
    for section, pred in all_predictions.items():
        if section == current_section:
            continue
        
        if "error" in pred:
            continue
            
        other_conf = pred.get("confidence", 0)
        
        # If another model has significantly higher confidence
        if other_conf > current_conf + DIFFERENCE_THRESHOLD:
            return {
                "is_valid": False,
                "warning": f"This appears to be a {pred['label']} - please try the {section} section instead",
                "suggested_section": section,
                "all_predictions": all_predictions
            }
    
    # Prediction seems valid
    return {
        "is_valid": True,
        "warning": None,
        "suggested_section": None,
        "all_predictions": all_predictions
    }

