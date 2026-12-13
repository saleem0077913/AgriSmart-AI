
from pathlib import Path

from PIL import Image, UnidentifiedImageError
from transformers import pipeline

# ==========================================
# AGRISMART AI - PLANT IMAGE TEST
# ==========================================

IMAGE_PATH = Path(r"C:\Users\User\Downloads\images (1).jpg")

MODEL_NAME = "neghani/plantvillage-mobilenetv2"


def main():
    # Step 1: Check image
    if not IMAGE_PATH.exists():
        print("ERROR: Image file nahi mili.")
        print(f"Image path: {IMAGE_PATH}")
        return

    try:
        image = Image.open(IMAGE_PATH).convert("RGB")
    except (UnidentifiedImageError, OSError) as error:
        print("ERROR: Image open nahi ho saki.")
        print(error)
        return

    print("Image successfully loaded!")
    print(f"Image size: {image.size}")
    print(f"Image path: {IMAGE_PATH}")

    # Step 2: Load AI model
    print("\nAI model load ho raha hai...")
    print("Pehli dafa model download hone mein waqt lag sakta hai.")

    try:
        classifier = pipeline(
            task="image-classification",
            model=MODEL_NAME,
            device=-1
        )
    except Exception as error:
        print("\nERROR: AI model load nahi hua.")
        print("Internet connection aur model availability check karein.")
        print(f"Details: {error}")
        return

    # Step 3: Analyze image
    print("\nImage analyze ho rahi hai...")

    try:
        predictions = classifier(image, top_k=5)
    except Exception as error:
        print("ERROR: Image analysis fail ho gayi.")
        print(error)
        return

    # Step 4: Show results
    print("\n" + "=" * 45)
    print("AGRISMART AI - PREDICTION RESULTS")
    print("=" * 45)

    for index, prediction in enumerate(predictions, start=1):
        label = prediction["label"]
        confidence = prediction["score"] * 100

        parts = label.split("___", 1)
        crop = parts[0].replace("_", " ")
        condition = (
            parts[1].replace("_", " ")
            if len(parts) > 1
            else "Unknown class"
        )

        print(f"\nPrediction {index}")
        print(f"Crop: {crop}")
        print(f"Class / Disease: {condition}")
        print(f"Model score: {confidence:.2f}%")

    print("\n" + "=" * 45)
    print("Note: Prediction guaranteed diagnosis nahi hai.")
    print("Image quality aur model ki training se accuracy")
    print("farq ho sakti hai.")
    print("=" * 45)


if __name__ == "__main__":
    main()
