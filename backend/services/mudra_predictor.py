import json
import logging
import os

import numpy as np
import tensorflow as tf
from PIL import UnidentifiedImageError

from config import MUDRA_MODEL_PATH, MUDRA_CLASSES_PATH
from utils.image_preprocessing import preprocess_image

IMAGE_SIZE = (160, 160)
logger = logging.getLogger(__name__)


class MudraPredictionError(Exception):
    """Base error for mudra prediction failures."""


class MudraInvalidImageError(MudraPredictionError):
    """Raised when uploaded bytes cannot be decoded as an image."""


class MudraModelLoadError(MudraPredictionError):
    """Raised when model/classes cannot be loaded."""

MODEL_LOAD_ERROR = None
model = None
MUDRA_CLASSES = None

try:
    if not os.path.exists(MUDRA_MODEL_PATH):
        raise FileNotFoundError(f"Mudra model not found: {MUDRA_MODEL_PATH}")
    if not os.path.exists(MUDRA_CLASSES_PATH):
        raise FileNotFoundError(f"Mudra classes file not found: {MUDRA_CLASSES_PATH}")

    model = tf.keras.models.load_model(MUDRA_MODEL_PATH)
    with open(MUDRA_CLASSES_PATH, "r", encoding="utf-8") as f:
        MUDRA_CLASSES = json.load(f)
except Exception as exc:
    MODEL_LOAD_ERROR = exc
    logger.exception("Mudra predictor initialization failed")

MUDRA_MEANINGS = {
    "alapadmam(1)": "Alapadma - A blooming lotus hand gesture representing purity, beauty, and spiritual awakening.",
    "anjali(1)": "Anjali - The prayer position, used to show respect, devotion, and greeting to the divine.",
    "aralam(1)": "Aralam - A gesture indicating 'no' or 'stop', also representing a shield or protection.",
    "ardhachandran(1)": "Ardhachandran - Half-moon gesture, representing the crescent moon and cosmic energy.",
    "ardhapataka(1)": "Ardhapataka - Half flag gesture, used to depict leaves, flags, or clouds.",
    "berunda(1)": "Berunda - A two-bird gesture symbolizing duality, harmony, and spiritual pairs.",
    "bramaram(1)": "Bramaram - The bee gesture, representing the humming bee and devotion to the divine.",
    "chakra(1)": "Chakra - The discus gesture, associated with Lord Vishnu and the wheel of time.",
    "chandrakala(1)": "Chandrakala - Moon speck gesture, representing the moon's glow and feminine energy.",
    "chaturam(1)": "Chaturam - Four gesture, representing the four directions or four Vedas.",
    "garuda(1)": "Garuda - The eagle gesture, associated with the mythical bird and divine vehicle.",
    "hamsapaksha(1)": "Hamsapaksha - Swan wing gesture, representing grace, purity, and spiritual journey.",
    "hamsasyam(1)": "Hamsasyam - Swan gesture, symbolizing wisdom, detachment, and spiritual realization.",
    "kangulam(1)": "Kangulam - Bulbous gesture, representing the elephantgoad and royal authority.",
    "kapith(1)": "Kapith - The capon fruit gesture, symbolizing abundance and prosperity.",
    "kapotham(1)": "Kapotham - Pigeon gesture, representing a bird and gentle, peaceful nature.",
    "karkatta(1)": "Karkatta - The crab gesture, associated with the zodiac sign and sideways movement.",
    "kartariswastika(1)": "Kartariswastika - Crossed scissors gesture, representing duality and balance.",
    "katakamukha_1": "Katakamukha - Entry through bracelet gesture, used for holding flowers and ornaments.",
    "katakamukha_2": "Katakamukha - Entry through bracelet gesture, used for holding flowers and ornaments.",
    "katakamukha_3": "Katakamukha - Entry through bracelet gesture, used for holding flowers and ornaments.",
    "katakavardhana(1)": "Katakavardhana - Enhancing bracelet gesture, symbolizing growth and enhancement.",
    "katrimukha(1)": "Katrimukha - Monkey face gesture, representing playfulness and agility.",
    "khatva(1)": "Khatva - The cot gesture, associated with Lord Vishnu's resting place.",
    "kilaka(1)": "Kilaka - The peg gesture, representing support, pillar, or fixed point.",
    "kurma(1)": "Kurma - The tortoise gesture, associated with Lord Vishnu's tortoise avatar.",
    "matsya(1)": "Matsya - The fish gesture, associated with Lord Vishnu's fish avatar and abundance.",
    "mayura(1)": "Mayura - The peacock gesture, representing beauty, pride, and the peacock feather.",
    "mrigasirsha(1)": "Mrigasirsha - Deer head gesture, representing gentle calling and feminine grace.",
    "mukulam(1)": "Mukulam - Bud gesture, representing a flower bud and potential for blossoming.",
    "mushti(1)": "Mushti - The fist gesture, representing strength, determination, and energy.",
    "nagabandha(1)": "Nagabandha - Serpent coil gesture, associated with Lord Vishnu's serpent companion.",
    "padmakosha(1)": "Padmakosha - Lotus bud gesture, representing spiritual unfolding and divine purity.",
    "pasha(1)": "Pasha - The noose gesture, associated with Lord Varaha and cosmic energy.",
    "pathaka(1)": "Pathaka - Flag gesture, representing victory, proclamation, and royal authority.",
    "pushpaputa(1)": "Pushpaputa - Flower gathering gesture, representing offering of flowers to the divine.",
    "sakata(1)": "Sakata - The cart gesture, representing vehicle and journey through life.",
    "samputa(1)": "Samputa - Casket gesture, representing treasure and hidden wisdom.",
    "sarpasirsha(1)": "Sarpasirsha - Serpent head gesture, representing kundalini energy and wisdom.",
    "shanka(1)": "Shanka - The conch shell gesture, associated with Lord Vishnu and sacred sound Om.",
    "shivalinga(1)": "Shivalinga - The lingam gesture, associated with Lord Shiva and divine masculine energy.",
    "shukatundam(1)": "Shukatundam - Parrot's beak gesture, representing pointed speech and precision.",
    "sikharam(1)": "Sikharam - The peak gesture, representing mountain, height, and achievement.",
    "simhamukham(1)": "Simhamukham - Lion face gesture, representing courage, power, and regal authority.",
    "suchi(1)": "Suchi - The needle gesture, representing sharp-pointed wisdom and precision.",
    "swastikam(1)": "Swastikam - The auspicious cross gesture, representing prosperity and good fortune.",
    "tamarachudam(1)": "Tamarachudam - Crest of the tamala tree gesture, representing divine fragrance.",
    "tripathaka(1)": "Tripathaka - Three-path gesture, representing crown, tree, or flames of knowledge.",
    "trishulam(1)": "Trishulam - The trident gesture, associated with Lord Shiva and triple powers.",
    "varaha(1)": "Varaha - The boar gesture, associated with Lord Vishnu's boar avatar.",
    # Fallback mappings for common variations
    "berunda": "Symbolizes two birds or duality in expression.",
    "tripathaka": "Represents crown, tree, arrow or flames.",
    "ardhapataka": "Used to depict leaves or a flag.",
    "pataka": "Represents clouds, forest, blessing, or denial depending on context.",
    "katakamukha": "Used to depict holding flowers, ornaments, or delicate actions.",
    "mrigashirsha": "Represents a deer head, gentle calling, or feminine grace.",
    "shikhara": "Represents a bow, pillar, or assertion of strength.",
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
    if class_index < 0 or class_index >= len(classes):
        raise MudraPredictionError(
            f"Predicted class index {class_index} is out of range for {len(classes)} classes"
        )
    return classes[class_index]


def _lookup_meaning(meanings, label):
    return meanings.get(label, meanings.get(str(label).lower(), "Meaning not available"))


def predict_mudra(image_bytes):
    if MODEL_LOAD_ERROR is not None:
        raise MudraModelLoadError(f"Mudra model failed to load: {MODEL_LOAD_ERROR}")

    if not image_bytes:
        raise MudraInvalidImageError("Uploaded file is empty.")

    try:
        image = preprocess_image(image_bytes, IMAGE_SIZE)
    except UnidentifiedImageError as exc:
        raise MudraInvalidImageError("Uploaded file is not a valid image.") from exc
    except OSError as exc:
        raise MudraInvalidImageError(f"Failed to read uploaded image: {exc}") from exc

    predictions = model.predict(image, verbose=0)
    scores = predictions[0] if np.ndim(predictions) > 1 else predictions

    if np.size(scores) == 0:
        raise MudraPredictionError("Model returned empty predictions.")

    class_index = int(np.argmax(scores))
    predicted_label = _resolve_label(MUDRA_CLASSES, class_index)
    confidence = float(np.max(scores))

    return {
        "label": predicted_label,
        "confidence": round(confidence * 100, 2),
        "meaning": _lookup_meaning(MUDRA_MEANINGS, predicted_label),
    }
