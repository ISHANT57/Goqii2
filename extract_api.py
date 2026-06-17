import json
import os
from urllib.parse import urlparse

har_files = ["booking-flow.har", "goqii-network.har", "fetch xhr.har"]
api_data = {}

for file in har_files:
    if not os.path.exists(file): continue
    with open(file, 'r', encoding='utf-8') as f:
        har = json.load(f)
        for entry in har.get('log', {}).get('entries', []):
            req = entry.get('request', {})
            url = req.get('url', '')
            method = req.get('method', '')
            
            # Filter only API calls (usually API domains or specific paths)
            parsed = urlparse(url)
            if "goqii" not in parsed.netloc: continue
            if parsed.netloc.endswith("cdn.goqii.com"): continue # skip cdns
            
            # Identify unique endpoint by path
            endpoint = parsed.path
            if endpoint not in api_data:
                api_data[endpoint] = {
                    "method": method,
                    "url": url,
                    "headers": {h['name']: h['value'] for h in req.get('headers', [])},
                    "query": {q['name']: q['value'] for q in req.get('queryString', [])},
                    "postData": req.get('postData', {}).get('text', ''),
                    "response_status": entry.get('response', {}).get('status')
                }

with open('api_extraction.json', 'w', encoding='utf-8') as out:
    json.dump(api_data, out, indent=2)

print(f"Extracted {len(api_data)} endpoints.")
