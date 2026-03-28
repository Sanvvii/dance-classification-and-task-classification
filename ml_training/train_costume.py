import os
import json
import tensorflow as tf
from tensorflow.keras import layers, models
from tensorflow.keras.applications import EfficientNetB0
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.callbacks import EarlyStopping, ModelCheckpoint

# =============================
# CONFIGURATION
# =============================

IMAGE_SIZE = (224, 224)
BATCH_SIZE = 32
EPOCHS = 25

DATASET_DIR = "dataset_costume"

MODEL_SAVE_PATH = "../backend/models/costume_model.h5"
CLASSES_SAVE_PATH = "../backend/models/costume_classes.json"

# =============================
# DATA GENERATOR
# =============================

datagen = ImageDataGenerator(
    rescale=1.0 / 255,
    validation_split=0.2,
    rotation_range=30,
    zoom_range=0.3,
    horizontal_flip=True,
    width_shift_range=0.2,
    height_shift_range=0.2,
    shear_range=0.2,
    brightness_range=[0.6, 1.4],
)

train_generator = datagen.flow_from_directory(
    DATASET_DIR,
    target_size=IMAGE_SIZE,
    batch_size=BATCH_SIZE,
    class_mode="categorical",
    subset="training"
)

val_generator = datagen.flow_from_directory(
    DATASET_DIR,
    target_size=IMAGE_SIZE,
    batch_size=BATCH_SIZE,
    class_mode="categorical",
    subset="validation"
)

print("Classes detected:", train_generator.class_indices)

# =============================
# MODEL (EfficientNet)
# =============================

base_model = EfficientNetB0(
    input_shape=(224, 224, 3),
    include_top=False,
    weights="imagenet"
)

base_model.trainable = True
for layer in base_model.layers[:-40]:
    layer.trainable = False

model = models.Sequential([
    base_model,
    layers.GlobalAveragePooling2D(),
    layers.Dropout(0.4),
    layers.Dense(256, activation="relu"),
    layers.Dense(train_generator.num_classes, activation="softmax")
])

model.compile(
    optimizer=tf.keras.optimizers.Adam(1e-5),
    loss="categorical_crossentropy",
    metrics=["accuracy"]
)

# =============================
# CALLBACKS
# =============================

callbacks = [
    EarlyStopping(patience=5, restore_best_weights=True),
    ModelCheckpoint(MODEL_SAVE_PATH, save_best_only=True)
]

# =============================
# TRAIN
# =============================

history = model.fit(
    train_generator,
    validation_data=val_generator,
    epochs=EPOCHS,
    callbacks=callbacks
)

final_val_accuracy = history.history.get("val_accuracy", [None])[-1]
print("Final val_accuracy:", final_val_accuracy)

# =============================
# SAVE CLASS LABELS
# =============================

class_indices = train_generator.class_indices
classes = {v: k for k, v in class_indices.items()}

with open(CLASSES_SAVE_PATH, "w") as f:
    json.dump(classes, f)

print("✅ Costume model saved successfully.")
print("Class mapping:", classes)
