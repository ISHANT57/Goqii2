import os
from PIL import Image

def analyze_image(path):
    print(f"Analyzing {path}")
    if not os.path.exists(path):
        print("Path does not exist")
        return
    img = Image.open(path)
    print(f"Format: {img.format}, Size: {img.size}, Mode: {img.mode}")
    # let's try to crop the 5 parts assuming they are horizontal or vertical
    w, h = img.size
    print(f"Width: {w}, Height: {h}")

    # find bounding boxes of non-transparent regions
    if img.mode == 'RGBA':
        bbox = img.getbbox()
        print(f"Global bbox: {bbox}")

if __name__ == "__main__":
    analyze_image(r"C:\Users\GOQii-Ishant\.gemini\antigravity-ide\brain\tempmediaStorage\media__1781672948657.png")
