import json
import os
from urllib.parse import urlparse

BASE = r"e:\Goqii app\goqii2"

lines = []
def w(s=""): lines.append(str(s))

# ─── 1. fetch xhr.har ─────────────────────────────────────────────────────────
with open(os.path.join(BASE, "fetch xhr.har"), "r", encoding="utf-8") as f:
    fetch_har = json.load(f)
xhr_entries = fetch_har["log"]["entries"]

w("="*80)
w("SECTION 1: UNIQUE XHR/FETCH ENDPOINTS")
w("="*80)
seen = set()
for e in xhr_entries:
    req = e["request"]
    resp = e.get("response", {})
    status = resp.get("status", "?")
    parsed = urlparse(req["url"])
    short = req["method"] + " " + parsed.scheme + "://" + parsed.netloc + parsed.path
    if short not in seen:
        seen.add(short)
        w(f"  [{status}] {short}")

w()
w("="*80)
w("SECTION 2: ALL XHR REQUESTS WITH QUERY PARAMS AND POST BODIES")
w("="*80)
for idx, e in enumerate(xhr_entries):
    req = e["request"]
    resp = e.get("response", {})
    status = resp.get("status", "?")
    parsed = urlparse(req["url"])
    w(f"\n[{idx}] [{status}] {req['method']} {req['url'][:180]}")
    if parsed.query:
        w(f"  QUERY: {parsed.query[:300]}")
    if req.get("postData"):
        body = req["postData"].get("text","")
        if body: w(f"  BODY: {body[:600]}")
    # Auth headers
    for h in req.get("headers", []):
        if h["name"].lower() in ("authorization","x-auth-token","cookie","x-user-id","token"):
            w(f"  HEADER {h['name']}: {h['value'][:120]}")

w()
w("="*80)
w("SECTION 3: JSON RESPONSE SAMPLES (first 40 entries)")
w("="*80)
for e in xhr_entries[:40]:
    resp = e.get("response", {})
    content = resp.get("content", {})
    mime = content.get("mimeType", "")
    text = content.get("text", "")
    if text and ("json" in mime.lower() or text.strip().startswith("{")):
        w(f"\nURL: {e['request']['url'][:120]}")
        w(f"RESPONSE: {text[:800]}")

# ─── 2. goqii-network.har (all requests) ─────────────────────────────────────
w()
w("="*80)
w("SECTION 4: GOQII-NETWORK.HAR - ALL UNIQUE ENDPOINTS")
w("="*80)
with open(os.path.join(BASE, "goqii-network.har"), "r", encoding="utf-8") as f:
    net_har = json.load(f)
net_entries = net_har["log"]["entries"]
seen2 = set()
for e in net_entries:
    req = e["request"]
    resp = e.get("response", {})
    status = resp.get("status", "?")
    parsed = urlparse(req["url"])
    short = req["method"] + " " + parsed.scheme + "://" + parsed.netloc + parsed.path
    if short not in seen2:
        seen2.add(short)
        w(f"  [{status}] {short}")

# ─── 3. images.har ────────────────────────────────────────────────────────────
w()
w("="*80)
w("SECTION 5: IMAGES - ALL URLs")
w("="*80)
with open(os.path.join(BASE, "images.har"), "r", encoding="utf-8") as f:
    img_har = json.load(f)
for e in img_har["log"]["entries"]:
    req = e["request"]
    resp = e.get("response", {})
    status = resp.get("status","?")
    w(f"  [{status}] {req['url'][:180]}")

out_path = os.path.join(BASE, "_har_analysis.txt")
with open(out_path, "w", encoding="utf-8") as f:
    f.write("\n".join(lines))
print("DONE. Written to:", out_path)
print("Total XHR entries:", len(xhr_entries))
print("Total Network entries:", len(net_entries))
