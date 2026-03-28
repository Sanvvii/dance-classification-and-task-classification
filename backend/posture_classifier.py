import json
import numpy as np
import tensorflow as tf
from .config import POSTURE_MODEL_PATH, POSTURE_CLASSES_PATH
from .utils.image_preprocessing import preprocess_image

MODEL_LOAD_ERROR = None

try:
    model = tf.keras.models.load_model(POSTURE_MODEL_PATH)

    with open(POSTURE_CLASSES_PATH, "r") as f:
        class_indices = json.load(f)

    # reverse dictionary
    idx_to_class = {v: k for k, v in class_indices.items()}

except Exception as e:
    MODEL_LOAD_ERROR = str(e)
    model = None
    idx_to_class = None


def classify_posture(image_file):
    if MODEL_LOAD_ERROR:
        return {"error": MODEL_LOAD_ERROR}

    image = preprocess_image(image_file, target_size=(224, 224))

    predictions = model.predict(image)
    predicted_index = np.argmax(predictions[0])
    confidence = float(np.max(predictions[0]))

    predicted_class = idx_to_class[predicted_index]

    return {
        "posture": predicted_class,
        "confidence": round(confidence * 100, 2)
    }
