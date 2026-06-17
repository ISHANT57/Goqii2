import json, sys, os

os.chdir(os.path.dirname(os.path.abspath(__file__)))

try:
    with open("booking-flow.har", "r", encoding="utf-8", errors="ignore") as f:
        har = json.load(f)

    entries = har.get("log", {}).get("entries", [])
    
    with open("parse_booking_keywords.txt", "w", encoding="utf-8") as out:
        out.write(f"Total HAR entries: {len(entries)}\n\n")

        for e in entries:
            req = e.get("request", {})
            url = req.get("url", "")
            method = req.get("method", "GET")
            
            url_lower = url.lower()
            if "goqii.com" in url_lower and ("book" in url_lower or "pay" in url_lower or "confirm" in url_lower or "success" in url_lower or "fail" in url_lower or "save" in url_lower):
                out.write(f"[{method}] {url}\n")
                if method == "POST":
                    out.write(f"  BODY: {req.get('postData', {}).get('text', '')[:500]}\n")
                out.write("\n")

except Exception as e:
    with open("parse_booking_keywords.txt", "w", encoding="utf-8") as out:
        out.write(f"Error: {e}")
