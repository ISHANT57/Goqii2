import os
import json
import re

src_dir = 'src'
out_dir = 'analysis_artifacts'

if not os.path.exists(out_dir):
    os.makedirs(out_dir)

FILE_INDEX = {}
COMPONENT_MAP = {}
API_MAP = {}
ROUTE_MAP = {}
HOOKS_MAP = {}
DEPENDENCY_GRAPH = {}
IMPORT_GRAPH = {}
STATE_FLOW_MAP = {}
FEATURE_MAP = {}
DEAD_CODE_REPORT = {"unused_files": [], "unused_exports": []}
SECURITY_REPORT = {"risks": []}
PERFORMANCE_REPORT = {"issues": []}

import_regex = re.compile(r'import\s+(?:{[^}]+}|[^{\s;]+)\s+from\s+[\'"]([^\'"]+)[\'"]')
component_regex = re.compile(r'(?:function\s+([A-Z][a-zA-Z0-9_]*)\s*\(|const\s+([A-Z][a-zA-Z0-9_]*)\s*=\s*(?:\([^)]*\)|)\s*=>)')
hook_regex = re.compile(r'use[A-Z][a-zA-Z0-9_]*')
api_regex = re.compile(r'(?:axios\.(get|post|put|delete|patch)|fetch)\s*\(\s*[\'"]([^\'"]+)[\'"]')
route_regex = re.compile(r'<(?:Route|PrivateRoute)\s+[^>]*path=[\'"]([^\'"]+)[\'"][^>]*element=\{<([A-Za-z0-9_]+)')
state_regex = re.compile(r'const\s+\[([^,]+),\s*set[A-Z][a-zA-Z0-9_]*\]\s*=\s*useState')

all_files = []

for root, _, files in os.walk(src_dir):
    for f in files:
        if f.endswith(('.js', '.jsx', '.ts', '.tsx')):
            fp = os.path.join(root, f)
            rel_path = fp.replace('\\', '/')
            all_files.append(rel_path)
            
            with open(fp, 'r', encoding='utf-8') as file:
                content = file.read()
            
            FILE_INDEX[rel_path] = {"size": len(content), "type": f.split('.')[-1]}
            
            imports = import_regex.findall(content)
            IMPORT_GRAPH[rel_path] = imports
            DEPENDENCY_GRAPH[rel_path] = [i for i in imports if i.startswith('.')]
            
            comps = []
            for match in component_regex.findall(content):
                comp = match[0] or match[1]
                if comp:
                    comps.append(comp)
                    if comp not in COMPONENT_MAP:
                        COMPONENT_MAP[comp] = {"file": rel_path, "hooks": [], "state": [], "api_calls": []}
            
            hooks = list(set(hook_regex.findall(content)))
            for h in hooks:
                if h not in HOOKS_MAP: HOOKS_MAP[h] = []
                if rel_path not in HOOKS_MAP[h]: HOOKS_MAP[h].append(rel_path)
            
            for c in comps:
                COMPONENT_MAP[c]["hooks"] = hooks
                
            states = state_regex.findall(content)
            if states: STATE_FLOW_MAP[rel_path] = states
            for c in comps: COMPONENT_MAP[c]["state"] = states
            
            for match in api_regex.findall(content):
                API_MAP[match[1]] = {"method": match[0] or 'GET', "file": rel_path}
                for c in comps: COMPONENT_MAP[c]["api_calls"].append(match[1])
                
            for match in route_regex.findall(content):
                ROUTE_MAP[match[0]] = {"component": match[1], "file": rel_path}
                
            if 'dangerouslySetInnerHTML' in content:
                SECURITY_REPORT["risks"].append({"file": rel_path, "risk": "XSS: dangerouslySetInnerHTML used"})
            if 'localStorage.setItem' in content:
                SECURITY_REPORT["risks"].append({"file": rel_path, "risk": "Sensitive data stored in localStorage"})

imported_paths = set()
for deps in DEPENDENCY_GRAPH.values():
    for d in deps:
        cleaned = re.sub(r'^(\./|\.\./)+', '', d)
        imported_paths.add(cleaned)

for f in all_files:
    if f not in ['src/index.js', 'src/App.jsx', 'src/App.js'] and 'reportWebVitals' not in f:
        is_imported = False
        for imp in imported_paths:
            if imp in f: is_imported = True
        if not is_imported:
            DEAD_CODE_REPORT["unused_files"].append(f)

def write_json(name, data):
    with open(os.path.join(out_dir, name), 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2)

write_json('FILE_INDEX.json', FILE_INDEX)
write_json('COMPONENT_MAP.json', COMPONENT_MAP)
write_json('API_MAP.json', API_MAP)
write_json('ROUTE_MAP.json', ROUTE_MAP)
write_json('HOOKS_MAP.json', HOOKS_MAP)
write_json('DEPENDENCY_GRAPH.json', DEPENDENCY_GRAPH)
write_json('IMPORT_GRAPH.json', IMPORT_GRAPH)
write_json('STATE_FLOW_MAP.json', STATE_FLOW_MAP)
write_json('FEATURE_MAP.json', FEATURE_MAP)
write_json('DEAD_CODE_REPORT.json', DEAD_CODE_REPORT)
write_json('SECURITY_REPORT.json', SECURITY_REPORT)
write_json('PERFORMANCE_REPORT.json', PERFORMANCE_REPORT)

print("Python analysis complete")
