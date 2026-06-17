import json
import base64
import struct
import os

HAR_PATH = r"E:\Goqii app\goqii2\allimages.har"

TARGET_URLS = [
    "https://appcdn.goqii.com/storeimg/85935_1596697887.png",
    "https://appcdn.goqii.com/storeimg/40495_1599211083.png",
    "https://appcdn.goqii.com/storeimg/72846_1599811583.png",
]

def get_image_dimensions(data, mime_type):
    try:
        if "png" in mime_type:
            if len(data) >= 24:
                width, height = struct.unpack(">II", data[16:24])
                return width, height
        elif "jpeg" in mime_type or "jpg" in mime_type:
            size = len(data)
            i = 2
            while i < size:
                if data[i] == 0xFF:
                    if i + 1 >= size:
                        break
                    marker = data[i + 1]
                    if 0xC0 <= marker <= 0xCF and marker not in (0xC4, 0xC8, 0xCC):
                        if i + 9 >= size:
                            break
                        height, width = struct.unpack(">HH", data[i+5:i+9])
                        return width, height
                    i += 2
                else:
                    i += 1
    except Exception as e:
        pass
    return None

def main():
    if not os.path.exists(HAR_PATH):
        print(f"File not found: {HAR_PATH}")
        return

    with open(HAR_PATH, "r", encoding="utf-8", errors="ignore") as f:
        har = json.load(f)

    entries = har.get("log", {}).get("entries", [])
    
    results = {}
    for entry in entries:
        req = entry.get("request", {})
        url = req.get("url", "")
        
        matching_target = None
        for target in TARGET_URLS:
            if target.lower() in url.lower():
                matching_target = target
                break
                
        if matching_target:
            resp = entry.get("response", {})
            content = resp.get("content", {})
            mime = content.get("mimeType", "").lower()
            text = content.get("text", "")
            encoding = content.get("encoding", "")
            
            dims = None
            if text:
                try:
                    if encoding == "base64":
                        data = base64.b64decode(text)
                    else:
                        data = text.encode("utf-8")
                    dims = get_image_dimensions(data, mime)
                except Exception:
                    pass
            
            results[matching_target] = {
                "url": url,
                "dims": f"{dims[0]}x{dims[1]}" if dims else "Unknown",
                "mime": mime
            }

    print("=== TARGET PLAN ICONS ===")
    for target in TARGET_URLS:
        res = results.get(target, {"url": "Not Found in HAR", "dims": "Unknown", "mime": "Unknown"})
        print(f"Target: {target}")
        print(f"  Dimensions: {res['dims']}")
        print("-" * 50)

if __name__ == "__main__":
    main()
