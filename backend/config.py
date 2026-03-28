import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

DANCE_MODEL_PATH = os.path.join(BASE_DIR, "models", "dance_model.h5")
MUDRA_MODEL_PATH = os.path.join(BASE_DIR, "models", "mudra_model.h5")
POSTURE_MODEL_PATH = os.path.join(BASE_DIR, "models", "posture_model.h5")
COSTUME_MODEL_PATH = os.path.join(BASE_DIR, "models", "costume_model.h5")

DANCE_CLASSES_PATH = os.path.join(BASE_DIR, "models", "dance_classes.json")
MUDRA_CLASSES_PATH = os.path.join(BASE_DIR, "models", "mudra_classes.json")
POSTURE_CLASSES_PATH = os.path.join(BASE_DIR, "models", "posture_classes.json")
COSTUME_CLASSES_PATH = os.path.join(BASE_DIR, "models", "costume_classes.json")

DANCE_IMAGE_SIZE = (160, 160)
MUDRA_IMAGE_SIZE = (160, 160)
POSTURE_IMAGE_SIZE = (224, 224)
COSTUME_IMAGE_SIZE = (160, 160)
