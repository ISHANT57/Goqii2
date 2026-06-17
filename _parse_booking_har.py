import json, sys, os

os.chdir(os.path.dirname(os.path.abspath(__file__)))

with open("booking-flow.har", "r", encoding="utf-8", errors="ignore") as f:
    har = json.load(f)

entries = har.get("log", {}).get("entries", [])

with open("parse_results.txt", "w", encoding="utf-8") as out:
    out.write(f"Total HAR entries: {len(entries)}\n\n")

    seen_urls = set()
    for e in entries:
        req = e.get("request", {})
        url = req.get("url", "")
        method = req.get("method", "GET")
        status = e.get("response", {}).get("status", "")

        if "goqii.com" not in url:
            continue

        # Unique URL per method
        key = f"{method}:{url.split('?')[0]}"
        if key in seen_urls:
            continue
        seen_urls.add(key)

        out.write(f"[{method}] {status} {url}\n")

        # Print request POST body
        if method == "POST":
            pd = req.get("postData", {})
            body_text = pd.get("text", "")
            if body_text:
                out.write(f"  >> POST BODY: {body_text[:500]}\n")

        # Print response body
        resp_text = e.get("response", {}).get("content", {}).get("text", "")
        if resp_text:
            out.write(f"  << RESPONSE: {resp_text[:500]}\n")
        out.write("\n")
