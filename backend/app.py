import tensorflow as tf

model = tf.keras.models.load_model("models/final_dance_model.keras")

from main import app
