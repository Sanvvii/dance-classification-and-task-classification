import json
import os

import numpy as np
import tensorflow as tf

from config import COSTUME_CLASSES_PATH, COSTUME_IMAGE_SIZE, COSTUME_MODEL_PATH
from utils.image_preprocessing import preprocess_image

MODEL_LOAD_ERROR = None
model = None
COSTUME_CLASSES = None

try:
    print("Loading costume model from:", COSTUME_MODEL_PATH)
    print("Exists?", os.path.exists(COSTUME_MODEL_PATH))

    model = tf.keras.models.load_model(COSTUME_MODEL_PATH)

    with open(COSTUME_CLASSES_PATH, "r", encoding="utf-8") as f:
        COSTUME_CLASSES = json.load(f)

except Exception as e:
    MODEL_LOAD_ERROR = str(e)
    print("COSTUME MODEL LOAD ERROR:", e)


def predict_costume(image_bytes):
    if MODEL_LOAD_ERROR:
        return {"error": MODEL_LOAD_ERROR}

    image = preprocess_image(image_bytes, target_size=COSTUME_IMAGE_SIZE)

    preds = model.predict(image, verbose=0)
    class_index = int(np.argmax(preds))
    confidence = float(np.max(preds)) * 100

    predicted_class = COSTUME_CLASSES[str(class_index)]

    return {"prediction": predicted_class, "confidence": round(confidence, 2)}
