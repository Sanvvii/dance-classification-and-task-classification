from PIL import Image
import numpy as np
import io

def preprocess_image(image_bytes, target_size):
    image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    image = image.resize(target_size)

    image_array = np.array(image) / 255.0
    image_array = np.expand_dims(image_array, axis=0)

    return image_array