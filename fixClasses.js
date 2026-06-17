const fs = require('fs');

try {
  const data = JSON.parse(fs.readFileSync('fetch xhr.har', 'utf8'));
  let classDataStr = null;

  for (const entry of data.log.entries) {
    if (entry.request.url.includes('fetch_all_pro_classes')) {
      const text = entry.response.content.text;
      if (text) {
        const parsed = JSON.parse(text);
        // It's usually { data: [...] } or { classes: [...] }
        const list = parsed.data || parsed.classes || parsed;
        classDataStr = JSON.stringify(list, null, 2);
        break;
      }
    }
  }

  if (classDataStr) {
    fs.writeFileSync('src/data/classAvailability.js', `export const CLASS_AVAILABILITY = ${classDataStr};\n\nexport default CLASS_AVAILABILITY;\n`);
    console.log('Successfully wrote class availability data!');
  } else {
    console.log('Could not find fetch_all_pro_classes in fetch xhr.har');
  }
} catch (e) {
  console.error(e.message);
}
