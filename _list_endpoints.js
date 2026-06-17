const fs = require('fs');
const path = require('path');

const harPath = path.join(__dirname, 'booking-flow.har');

try {
  const data = fs.readFileSync(harPath, 'utf8');
  const har = JSON.parse(data);
  const entries = har.log?.entries || [];

  const endpoints = new Set();
  
  for (const e of entries) {
    const req = e.request || {};
    let url = req.url || '';
    if (!url.includes('goqii.com')) continue;
    
    // Extract pathname
    let pathname = '';
    try {
      const parsed = new URL(url);
      pathname = parsed.pathname;
    } catch(err) {
      pathname = url.split('?')[0];
    }
    
    if (pathname.includes('/storeimg/') || pathname.includes('/usercon/') || pathname.includes('.css') || pathname.includes('.js') || pathname.includes('.png') || pathname.includes('.jpg') || pathname.includes('.ico')) {
        continue;
    }
    
    endpoints.add(`${req.method} ${pathname}`);
  }

  console.log('--- GOQII ENDPOINTS ---');
  for (const ep of endpoints) {
    console.log(ep);
  }
} catch (err) {
  console.error(err);
}
