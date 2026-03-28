import json
import os
import random
import tensorflow as tf
from tensorflow.keras import layers, models
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input

# -----------------------------
# CONFIGURATION
# -----------------------------
SCRIPT_DIR = os.path.dirname(__file__)
DATASET_DIR = os.path.join(SCRIPT_DIR, "dataset_mudra")

IMAGE_SIZE = (160, 160)   # Optimized for CPU
BATCH_SIZE = 16           # Smaller for CPU
EPOCHS = 8                # Faster experimentation
MODEL_NAME = "mudra_model.h5"
CLASSES_NAME = "mudra_classes.json"
SEED = 123
VAL_SPLIT = 0.2

ALLOWED_EXTS = (".jpg", ".jpeg", ".png", ".bmp", ".gif")

# -----------------------------
# INDEX DATASET
# -----------------------------
def index_dataset(dataset_dir):
    class_names = sorted([d.name for d in os.scandir(dataset_dir) if d.is_dir()])
    if not class_names:
        raise ValueError(f"No class folders found in: {dataset_dir}")

    file_paths = []
    labels = []

    for idx, class_name in enumerate(class_names):
        class_dir = os.path.join(dataset_dir, class_name)
        for root, _, files in os.walk(class_dir):
            for filename in files:
                if filename.lower().endswith(ALLOWED_EXTS):
                    file_paths.append(os.path.join(root, filename))
                    labels.append(idx)

    return class_names, file_paths, labels


class_names, file_paths, labels = index_dataset(DATASET_DIR)

rng = random.Random(SEED)
indices = list(range(len(file_paths)))
rng.shuffle(indices)

file_paths = [file_paths[i] for i in indices]
labels = [labels[i] for i in indices]

val_count = int(len(file_paths) * VAL_SPLIT)

val_paths = file_paths[:val_count]
val_labels = labels[:val_count]

train_paths = file_paths[val_count:]
train_labels = labels[val_count:]

NUM_CLASSES = len(class_names)

print("Mudra classes detected:", NUM_CLASSES)
print("Training images:", len(train_paths))
print("Validation images:", len(val_paths))

# -----------------------------
# DATA PIPELINE
# -----------------------------
data_augmentation = tf.keras.Sequential([
    layers.RandomRotation(0.1),
    layers.RandomZoom(0.2),
    layers.RandomFlip("horizontal")
])

def load_image(path, label):
    image = tf.io.read_file(path)
    image = tf.image.decode_image(image, channels=3, expand_animations=False)
    image = tf.image.resize(image, IMAGE_SIZE)
    image = tf.cast(image, tf.float32)
    image = preprocess_input(image)  # Required for MobileNet
    label = tf.one_hot(label, NUM_CLASSES)
    return image, label


def make_dataset(paths, labels, augment=False):
    ds = tf.data.Dataset.from_tensor_slices((paths, labels))
    if augment:
        ds = ds.shuffle(len(paths), seed=SEED)
    ds = ds.map(load_image, num_parallel_calls=tf.data.AUTOTUNE)
    if augment:
        ds = ds.map(lambda x, y: (data_augmentation(x, training=True), y))
    ds = ds.batch(BATCH_SIZE).prefetch(tf.data.AUTOTUNE)
    return ds


train_data = make_dataset(train_paths, train_labels, augment=True)
val_data = make_dataset(val_paths, val_labels, augment=False)

# -----------------------------
# MODEL (MobileNetV2 - 160)
# -----------------------------
base_model = MobileNetV2(
    input_shape=(160, 160, 3),   # MUST match IMAGE_SIZE
    include_top=False,
    weights="imagenet"
)

base_model.trainable = False  # Freeze backbone initially

model = models.Sequential([
    base_model,
    layers.GlobalAveragePooling2D(),
    layers.Dropout(0.3),
    layers.Dense(NUM_CLASSES, activation="softmax")
])

# -----------------------------
# COMPILE
# -----------------------------
model.compile(
    optimizer=tf.keras.optimizers.Adam(learning_rate=1e-4),
    loss="categorical_crossentropy",
    metrics=["accuracy"]
)

model.summary()

# -----------------------------
# TRAIN
# -----------------------------
history = model.fit(
    train_data,
    validation_data=val_data,
    epochs=EPOCHS
)

# -----------------------------
# SAVE MODEL
# -----------------------------
project_root = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
models_dir = os.path.join(project_root, "backend", "models")
os.makedirs(models_dir, exist_ok=True)

model_path = os.path.join(models_dir, MODEL_NAME)
classes_path = os.path.join(models_dir, CLASSES_NAME)

model.save(model_path)

with open(classes_path, "w", encoding="utf-8") as f:
    json.dump(class_names, f, indent=2)

print("Mudra model trained and saved successfully!")
print("Model:", model_path)
print("Classes:", classes_path)
