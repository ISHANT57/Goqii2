const fs = require('fs');

const harFiles = ["fetch xhr.har", "goqii-network.har"];

let found = false;

for (const file of harFiles) {
  if (found) break;
  try {
    const data = fs.readFileSync(file, 'utf8');
    const har = JSON.parse(data);
    const entries = har.log && har.log.entries ? har.log.entries : [];
    
    for (const entry of entries) {
      if (entry.request && entry.request.url.includes("fetch_all_pro_classes")) {
        const text = entry.response && entry.response.content ? entry.response.content.text : null;
        if (text) {
          fs.writeFileSync('classes_response.json', text);
          console.log(`Saved response from ${file}`);
          found = true;
          break;
        }
      }
    }
  } catch(e) {
    console.error(e.message);
  }
}
