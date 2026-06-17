const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');
const outDir = path.join(__dirname, 'analysis_artifacts');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// Maps
const FILE_INDEX = {};
const COMPONENT_MAP = {};
const API_MAP = {};
const ROUTE_MAP = {};
const HOOKS_MAP = {};
const DEPENDENCY_GRAPH = {};
const IMPORT_GRAPH = {};
const STATE_FLOW_MAP = {};
const FEATURE_MAP = {};
const DEAD_CODE_REPORT = { unused_files: [], unused_exports: [] };
const SECURITY_REPORT = { risks: [] };
const PERFORMANCE_REPORT = { issues: [] };

let allExportedEntities = new Set();
let allImportedEntities = new Set();
let allFiles = [];

// Regex Patterns
const importRegex = /import\s+(?:{[^}]+}|[^{\s;]+)\s+from\s+['"]([^'"]+)['"]/g;
const componentRegex = /function\s+([A-Z][a-zA-Z0-9_]*)\s*\(([^)]*)\)|const\s+([A-Z][a-zA-Z0-9_]*)\s*=\s*(?:=>|\([^)]*\)\s*=>)/g;
const hookRegex = /use[A-Z][a-zA-Z0-9_]*/g;
const apiRegex = /(?:axios\.(get|post|put|delete|patch)|fetch)\s*\(\s*['"]([^'"]+)['"]/g;
const routeRegex = /<(?:Route|PrivateRoute)\s+[^>]*path=['"]([^'"]+)['"][^>]*element=\{<([A-Za-z0-9_]+)/g;
const innerHtmlRegex = /dangerouslySetInnerHTML/g;
const localStoreRegex = /localStorage\.setItem\(['"]([^'"]*(?:token|auth|key|secret)[^'"]*)['"]/gi;
const stateRegex = /const\s+\[([^,]+),\s*set[A-Z][a-zA-Z0-9_]*\]\s*=\s*useState/g;

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else {
      results.push(file);
    }
  });
  return results;
}

function processFile(filePath) {
  const ext = path.extname(filePath);
  if (!['.js', '.jsx', '.ts', '.tsx'].includes(ext)) return;
  
  const content = fs.readFileSync(filePath, 'utf8');
  const relativePath = path.relative(__dirname, filePath).replace(/\\/g, '/');
  allFiles.push(relativePath);
  
  FILE_INDEX[relativePath] = { size: content.length, type: ext };
  
  // Dependencies
  let imports = [];
  let match;
  while ((match = importRegex.exec(content)) !== null) {
    imports.push(match[1]);
    allImportedEntities.add(match[1]); // Note: Doesn't track exact destructured imports yet
  }
  IMPORT_GRAPH[relativePath] = imports;
  DEPENDENCY_GRAPH[relativePath] = imports.filter(i => i.startsWith('.'));
  
  // Components
  let components = [];
  while ((match = componentRegex.exec(content)) !== null) {
    const compName = match[1] || match[3];
    if (compName) {
      components.push(compName);
      if (!COMPONENT_MAP[compName]) {
        COMPONENT_MAP[compName] = { file: relativePath, props: match[2] || '', hooks: [], state: [], api_calls: [] };
      }
    }
  }
  
  // Hooks
  let hooksUsed = new Set();
  while ((match = hookRegex.exec(content)) !== null) {
    hooksUsed.add(match[0]);
    if (!HOOKS_MAP[match[0]]) HOOKS_MAP[match[0]] = [];
    if (!HOOKS_MAP[match[0]].includes(relativePath)) HOOKS_MAP[match[0]].push(relativePath);
  }
  components.forEach(c => { if(COMPONENT_MAP[c]) COMPONENT_MAP[c].hooks = Array.from(hooksUsed); });
  
  // State
  let states = [];
  while ((match = stateRegex.exec(content)) !== null) {
    states.push(match[1].trim());
  }
  components.forEach(c => { if(COMPONENT_MAP[c]) COMPONENT_MAP[c].state = states; });
  if (states.length > 0) STATE_FLOW_MAP[relativePath] = states;
  
  // API Calls
  while ((match = apiRegex.exec(content)) !== null) {
    const method = match[1] || 'GET';
    const endpoint = match[2];
    API_MAP[endpoint] = { method, file: relativePath };
    components.forEach(c => { if(COMPONENT_MAP[c]) COMPONENT_MAP[c].api_calls.push(endpoint); });
  }
  
  // Routes
  while ((match = routeRegex.exec(content)) !== null) {
    ROUTE_MAP[match[1]] = { component: match[2], file: relativePath };
  }
  
  // Security
  if (innerHtmlRegex.test(content)) {
    SECURITY_REPORT.risks.push({ file: relativePath, risk: 'XSS: dangerouslySetInnerHTML used' });
  }
  if (localStoreRegex.test(content)) {
    SECURITY_REPORT.risks.push({ file: relativePath, risk: 'Sensitive data stored in localStorage' });
  }
}

// Execute Analysis
const files = walk(srcDir);
files.forEach(processFile);

// Simple Dead Code Detection (Files never imported by other internal files, excluding index.js/App.js)
const importedPaths = new Set();
Object.values(DEPENDENCY_GRAPH).flat().forEach(imp => {
  let cleaned = imp.replace(/^(\.\/|\.\.\/)/g, '');
  importedPaths.add(cleaned);
});

allFiles.forEach(file => {
  const baseName = path.basename(file, path.extname(file));
  if (file !== 'src/index.js' && file !== 'src/App.jsx' && file !== 'src/App.js' && !file.includes('reportWebVitals')) {
    let isImported = false;
    // Check if any imported path matches this file
    for (let imp of importedPaths) {
      if (file.includes(imp)) isImported = true;
    }
    if (!isImported) DEAD_CODE_REPORT.unused_files.push(file);
  }
});

// Output JSONs
function write(name, data) {
  fs.writeFileSync(path.join(outDir, name), JSON.stringify(data, null, 2));
}

write('FILE_INDEX.json', FILE_INDEX);
write('COMPONENT_MAP.json', COMPONENT_MAP);
write('API_MAP.json', API_MAP);
write('ROUTE_MAP.json', ROUTE_MAP);
write('HOOKS_MAP.json', HOOKS_MAP);
write('DEPENDENCY_GRAPH.json', DEPENDENCY_GRAPH);
write('IMPORT_GRAPH.json', IMPORT_GRAPH);
write('STATE_FLOW_MAP.json', STATE_FLOW_MAP);
write('FEATURE_MAP.json', FEATURE_MAP); // Placeholder for deeper semantic mapping
write('DEAD_CODE_REPORT.json', DEAD_CODE_REPORT);
write('SECURITY_REPORT.json', SECURITY_REPORT);
write('PERFORMANCE_REPORT.json', PERFORMANCE_REPORT);

console.log('Static analysis complete. Artifacts saved to analysis_artifacts/.');
