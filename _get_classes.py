import json

har_files = ['goqii-network.har', 'booking-flow.har', 'fetch xhr.har']
found = False

for file in har_files:
    try:
        with open(file, 'r', encoding='utf-8', errors='ignore') as f:
            data = json.load(f)
        
        for entry in data.get('log', {}).get('entries', []):
            url = entry.get('request', {}).get('url', '')
            if 'fetch_all_pro_classes' in url:
                text = entry.get('response', {}).get('content', {}).get('text', '')
                if text:
                    with open('classes_dump.json', 'w', encoding='utf-8') as out:
                        out.write(text)
                    print(f"Dumped from {file}")
                    found = True
                    break
        if found: break
    except Exception as e:
        print(f"Error on {file}: {e}")

if not found:
    print("Not found")
