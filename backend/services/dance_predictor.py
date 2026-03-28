import json
import os

import numpy as np
import tensorflow as tf
from tensorflow import keras

from config import DANCE_MODEL_PATH
from utils.image_preprocessing import preprocess_image

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMAGE_SIZE = (160, 160)
DANCE_CLASSES_PATH = os.path.join(BASE_DIR, "models", "dance_classes.json")

resolved_model_path = (
    DANCE_MODEL_PATH if os.path.isabs(DANCE_MODEL_PATH) else os.path.join(BASE_DIR, DANCE_MODEL_PATH)
)

# Load model
model = keras.models.load_model(resolved_model_path, compile=False)

with open(DANCE_CLASSES_PATH, "r") as f:
    DANCE_CLASSES = json.load(f)

DANCE_MEANINGS = {
    "bharatanatyam": "A temple-origin dance form known for geometric lines, rhythmic footwork, and expressive storytelling.",
    "kathak": "A North Indian style characterized by spins, intricate footwork, and narrative expression.",
    "kathakali": "A theatrical Kerala tradition with elaborate makeup, costumes, and dramatic facial expression.",
    "kuchipudi": "An Andhra Pradesh dance-drama tradition blending graceful movement with expressive acting.",
    "mohiniyattam": "A lyrical Kerala dance style emphasizing soft, flowing movements and feminine grace.",
    "odissi": "An Odisha classical form known for tribhangi posture, sculptural poses, and devotional themes.",
    "manipuri": "A devotional style from Manipur with gentle circular motion and refined grace.",
    "sattriya": "An Assamese classical dance tradition rooted in Vaishnavite monasteries and spiritual storytelling.",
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


def predict_dance(image_bytes):
    image = preprocess_image(image_bytes, IMAGE_SIZE)
    predictions = model.predict(image, verbose=0)
    class_index = int(np.argmax(predictions))
    confidence = float(predictions[0][class_index])
    predicted_label = _resolve_label(DANCE_CLASSES, class_index)

    return {
        "label": predicted_label,
        "confidence": round(confidence * 100, 2),
        "meaning": _lookup_meaning(DANCE_MEANINGS, predicted_label),
    }

