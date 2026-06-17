import json
import base64
import io
import os
from PIL import Image

BASE = r"E:\Goqii app\goqii2"

def parse_har_for_images(har_filename):
    har_path = os.path.join(BASE, har_filename)
    if not os.path.exists(har_path):
        print(f"File {har_path} not found.")
        return
    
    print(f"\nParsing {har_filename}...")
    try:
        with open(har_path, "r", encoding="utf-8", errors="ignore") as f:
            har = json.load(f)
    except Exception as e:
        print(f"Error loading {har_filename}: {e}")
        return

    entries = har.get("log", {}).get("entries", [])
    print(f"Total entries: {len(entries)}")

    for entry in entries:
        req = entry.get("request", {})
        url = req.get("url", "")
        
        # Check if it's an image or has image-like extension/mimetype
        resp = entry.get("response", {})
        content = resp.get("content", {})
        mime = content.get("mimeType", "").lower()
        
        is_img = "image" in mime or any(ext in url.lower() for ext in [".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"])
        if is_img:
            text = content.get("text", "")
            encoding = content.get("encoding", "")
            
            width, height = "Unknown", "Unknown"
            
            if text:
                try:
                    if encoding == "base64":
                        img_data = base64.b64decode(text)
                    else:
                        img_data = text.encode("utf-8")
                    
                    img = Image.open(io.BytesIO(img_data))
                    width, height = img.size
                except Exception as ex:
                    # Could be SVG or failed to parse
                    pass
            
            print(f"URL: {url}")
            print(f"  Mime: {mime}")
            print(f"  Dimensions: {width}x{height}")
            print(f"  Size (Content-Length): {resp.get('headers', [])}")
            print("-" * 50)

if __name__ == "__main__":
    # Let's inspect images.har or allimages.har
    # If allimages.har is very big, let's first check images.har
    parse_har_for_images("images.har")
