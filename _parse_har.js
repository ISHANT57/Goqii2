const fs = require('fs');
const path = require('path');

const harPath = path.join(__dirname, 'fetch xhr.har');
const outPath = path.join(__dirname, 'src', 'data', 'classAvailability.js');

try {
  const data = fs.readFileSync(harPath, 'utf8');
  const har = JSON.parse(data);
  const entries = har.log?.entries || [];

  let classData = null;
  for (const e of entries) {
    const req = e.request || {};
    let url = req.url || '';
    if (url.includes('fetch_all_pro_classes')) {
        const bodyText = e.response?.content?.text;
        if (bodyText) {
            classData = bodyText;
            break;
        }
    }
  }

  if (classData) {
      fs.writeFileSync(outPath, `export const CLASS_AVAILABILITY = ${classData};\n`, 'utf8');
      console.log('Successfully wrote classAvailability.js');
  } else {
      console.log('Could not find fetch_all_pro_classes response');
  }

} catch (err) {
  console.error(err);
}
