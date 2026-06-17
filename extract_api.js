const fs = require('fs');
const url = require('url');

const harFiles = ["booking-flow.har", "goqii-network.har", "fetch xhr.har", "allimages.har"];
const apiData = {};

harFiles.forEach(file => {
  try {
    if (!fs.existsSync(file)) return;
    const data = fs.readFileSync(file, 'utf8');
    const har = JSON.parse(data);
    const entries = har.log && har.log.entries ? har.log.entries : [];
    
    entries.forEach(entry => {
      const req = entry.request;
      if (!req || !req.url) return;
      
      const parsed = url.parse(req.url);
      if (!parsed.hostname || !parsed.hostname.includes("goqii")) return;
      if (parsed.hostname.includes("cdn.goqii.com")) return; // skip cdn
      
      const endpoint = parsed.pathname;
      if (!apiData[endpoint]) {
        const headers = {};
        (req.headers || []).forEach(h => headers[h.name] = h.value);
        
        const query = {};
        (req.queryString || []).forEach(q => query[q.name] = q.value);
        
        let postData = "";
        if (req.postData && req.postData.text) {
          postData = req.postData.text;
        }
        
        apiData[endpoint] = {
          method: req.method,
          url: req.url,
          headers,
          query,
          postData,
          responseStatus: entry.response && entry.response.status ? entry.response.status : null
        };
      }
    });
  } catch (err) {
    console.error("Error reading " + file, err.message);
  }
});

fs.writeFileSync('api_extraction.json', JSON.stringify(apiData, null, 2));
console.log("Extracted " + Object.keys(apiData).length + " endpoints to api_extraction.json");
