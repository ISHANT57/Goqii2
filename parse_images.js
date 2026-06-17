const fs = require('fs');
const path = require('path');

const harFilename = 'allimages.har';
const harPath = path.join(__dirname, harFilename);

if (!fs.existsSync(harPath)) {
  console.log(`File not found: ${harPath}`);
  process.exit(1);
}

console.log(`Parsing ${harFilename}...`);
const harData = fs.readFileSync(harPath, 'utf8');
const har = JSON.parse(harData);
const entries = har.log?.entries || [];

console.log(`Total entries: ${entries.length}`);

function getImageDimensions(buffer, mimeType) {
  try {
    if (mimeType.includes('png')) {
      // PNG header: Width at 16-19, Height at 20-23
      const width = buffer.readUInt32BE(16);
      const height = buffer.readUInt32BE(20);
      return { width, height };
    } else if (mimeType.includes('jpeg') || mimeType.includes('jpg')) {
      // JPEG SOF parsing
      let i = 2;
      while (i < buffer.length) {
        if (buffer[i] === 0xFF) {
          const marker = buffer[i + 1];
          // SOF0 (0xC0) - SOF15 (0xCF) except DHT (0xC4), DAC (0xCC), etc.
          if ((marker >= 0xC0 && marker <= 0xCF) && marker !== 0xC4 && marker !== 0xC8 && marker !== 0xCC) {
            // SOF marker found
            // Length: bytes i+2, i+3
            // Precision: byte i+4
            // Height: bytes i+5, i+6
            // Width: bytes i+7, i+8
            const height = buffer.readUInt16BE(i + 5);
            const width = buffer.readUInt16BE(i + 7);
            return { width, height };
          }
          i += 2;
        } else {
          i++;
        }
      }
    }
  } catch (e) {
    console.error('Error parsing dimensions:', e.message);
  }
  return null;
}

const found = [];

for (const entry of entries) {
  const req = entry.request || {};
  const url = req.url || '';
  const resp = entry.response || {};
  const content = resp.content || {};
  const mime = (content.mimeType || '').toLowerCase();
  
  const isImg = mime.includes('image') || /\.(png|jpg|jpeg|webp|gif|svg)$/i.test(url);
  if (isImg) {
    const text = content.text;
    const encoding = content.encoding;
    let dims = null;
    
    if (text) {
      try {
        const buffer = encoding === 'base64' ? Buffer.from(text, 'base64') : Buffer.from(text, 'utf8');
        dims = getImageDimensions(buffer, mime);
      } catch (err) {
        // failed to parse
      }
    }
    
    found.push({
      url,
      mime,
      width: dims ? dims.width : 'Unknown',
      height: dims ? dims.height : 'Unknown',
    });
  }
}

console.log('--- FOUND IMAGES ---');
found.forEach(img => {
  console.log(`URL: ${img.url}`);
  console.log(`  MIME: ${img.mime}`);
  console.log(`  Dimensions: ${img.width}x${img.height}`);
  console.log('----------------------------------------');
});
