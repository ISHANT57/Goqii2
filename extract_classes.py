import json

def extract_classes():
    har_path = r"e:\Goqii app\goqii2\goqii-network.har"
    with open(har_path, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    classes_json = None
    for entry in data.get('log', {}).get('entries', []):
        url = entry.get('request', {}).get('url', '')
        if 'fetch_all_pro_classes' in url:
            classes_json = entry.get('response', {}).get('content', {}).get('text', '')
            break
            
    if classes_json:
        # Save as classAvailability.js
        with open(r"e:\Goqii app\goqii2\src\data\classAvailability.js", 'w', encoding='utf-8') as out:
            # Note: Assuming classes_json is a JSON object with a 'data' array.
            # We'll just export the parsed JSON object directly.
            parsed = json.loads(classes_json)
            # Typically it's parsed['data']
            if 'data' in parsed:
                data_str = json.dumps(parsed['data'], indent=2)
            else:
                data_str = json.dumps(parsed, indent=2)
            out.write("export const CLASS_AVAILABILITY = " + data_str + ";\n\nexport default CLASS_AVAILABILITY;")
        print("Classes written to src/data/classAvailability.js")
    else:
        print("fetch_all_pro_classes not found in HAR")

extract_classes()
