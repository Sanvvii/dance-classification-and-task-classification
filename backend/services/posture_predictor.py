import json
import numpy as np
import tensorflow as tf
from config import (
    POSTURE_MODEL_PATH,
    POSTURE_CLASSES_PATH,
    POSTURE_IMAGE_SIZE,
)
from utils.image_preprocessing import preprocess_image

model = tf.keras.models.load_model(POSTURE_MODEL_PATH)

with open(POSTURE_CLASSES_PATH, "r") as f:
    POSTURE_CLASSES = json.load(f)

POSTURE_MEANINGS = {
    "ardhamandalam": "A half-mandala stance where one leg is in mandala while the other is in a semi-plie, representing a balanced and graceful posture.",
    "garuda": "The eagle pose - a stance with legs crossed at calves, symbolizing the mythical eagle and divine power.",
    "muzhumandi": "A deep kneeling posture with both knees on ground, used in Bharatanatyam for divine offerings.",
    "nagabandham": "The serpent pose - a coiled position symbolizing Lord Vishnu's serpent companion and cosmic energy.",
    "nataraj": "The dancing Shiva pose - the iconic posture of Lord Nataraja representing cosmic dance and divine energy.",
    "prenkhana": "A lying down or reclining posture, often depicting Lord Vishnu's repose on Shesha serpent.",
    "samapadam": "A standing pose with feet together (equal feet), representing balance, stability, and symmetry.",
    "swastika": "A cross-legged standing position where legs form the swastika symbol, denoting prosperity and wellbeing.",
    "abhanga": "A gentle off-center stance with subtle asymmetry that conveys relaxed elegance.",
    "samabhanga": "A balanced, symmetrical stance that signifies composure and stability.",
    "tribhanga": "A three-bend posture creating an S-shaped body line, central to expressive Indian dance aesthetics.",
}


def _resolve_label(classes, class_index):
    if isinstance(classes, dict):
        # Supports both index->label and label->index JSON formats.
        direct = classes.get(str(class_index), classes.get(class_index))
        if direct is not None:
            return direct
        for label, idx in classes.items():
            if idx == class_index:
                return label
        return str(class_index)
    return classes[class_index]


def _lookup_meaning(meanings, label):
    return meanings.get(label, meanings.get(str(label).lower(), "Meaning not available"))


def predict_posture(image_bytes):
    image = preprocess_image(image_bytes, POSTURE_IMAGE_SIZE)
    predictions = model.predict(image, verbose=0)
    pred_index = int(np.argmax(predictions))
    predicted_label = _resolve_label(POSTURE_CLASSES, pred_index)
    confidence = float(np.max(predictions))

    return {
        "label": predicted_label,
        "confidence": round(confidence * 100, 2),
        "meaning": _lookup_meaning(POSTURE_MEANINGS, predicted_label),
    }
