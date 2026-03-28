import os
from icrawler.builtin import BingImageCrawler
from PIL import Image
import imagehash
from tqdm import tqdm

# =========================
# CONFIGURATION
# =========================

CLASSES = {
    "bharatanatyam": "Bharatanatyam costume full body stage",
    "kuchipudi": "Kuchipudi costume full body stage",
    "odissi": "Odissi costume full body stage",
    "kathak": "Kathak classical dance costume full body stage",
    "mohiniyattam": "Mohiniyattam costume full body stage",
    "kathakali": "Kathakali costume full body stage",
    "manipuri": "Manipuri classical dance costume full body",
    "sattriya": "Sattriya dance costume full body stage"
}

IMAGES_PER_CLASS = 250
IMAGE_SIZE = (160, 160)

RAW_DIR = "raw_8_costume"
CLEAN_DIR = "cleaned_costume_dataset_8"

# =========================
# DOWNLOAD USING BING
# =========================

def download_images():
    os.makedirs(RAW_DIR, exist_ok=True)

    for class_name, query in CLASSES.items():
        print(f"\nDownloading {class_name}...")
        save_path = os.path.join(RAW_DIR, class_name)
        os.makedirs(save_path, exist_ok=True)

        crawler = BingImageCrawler(storage={"root_dir": save_path})
        crawler.crawl(keyword=query, max_num=IMAGES_PER_CLASS)

# =========================
# CLEAN DATASET
# =========================

def clean_images():
    os.makedirs(CLEAN_DIR, exist_ok=True)

    for class_name in CLASSES.keys():

        raw_path = os.path.join(RAW_DIR, class_name)
        clean_path = os.path.join(CLEAN_DIR, class_name)

        os.makedirs(clean_path, exist_ok=True)

        print(f"\nCleaning {class_name}...")

        hashes = set()

        for file in tqdm(os.listdir(raw_path)):

            try:
                img_path = os.path.join(raw_path, file)
                img = Image.open(img_path).convert("RGB")

                img = img.resize(IMAGE_SIZE)

                img_hash = imagehash.average_hash(img)

                if img_hash in hashes:
                    continue

                hashes.add(img_hash)

                img.save(os.path.join(clean_path, file))

            except:
                continue

# =========================
# MAIN
# =========================

if __name__ == "__main__":

    print("STEP 1: Downloading images...")
    download_images()

    print("\nSTEP 2: Cleaning images...")
    clean_images()

    print("\nDataset successfully created in 'cleaned_costume_dataset_8'")