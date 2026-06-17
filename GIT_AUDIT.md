# GIT_AUDIT.md

## Repository Audit Report

An exhaustive review of the repository was conducted to classify all files and ensure a production-ready, clean Git history.

### Files Safe to Commit (Category A)
- **Source Code:** `src/` folder (React components, utilities, routes, CSS).
- **Public Assets:** `public/` folder (HTML, icons).
- **Configuration Files:** `package.json`, `package-lock.json`, `tailwind.config.js`, `postcss.config.js`.
- **Environment Example:** `.env.example`.
- **Documentation:** `docs/` folder, `README.md`.

### Files to Ignore (Category B)
- **Dependencies:** `node_modules/` (Already ignored).
- **Environment Files:** `.env` (Contains unencrypted config and potential sensitive keys).
- **Build Output:** `build/`, `dist/`.
- **Cache & Logs:** `.eslintcache`, `npm-debug.log`, `yarn-error.log`.
- **IDE Settings:** `.vscode/`, `.idea/`.
- **OS Files:** `.DS_Store`, `Thumbs.db`.
- **Analysis Output:** `analysis_artifacts/`, `parse_results.txt`, `parse_results_post.txt`, `bundles.json`.
- **DOM / Output Files:** `dom.html`.

### Files Requiring Manual Review (Category C)
These files appear to be local development artifacts, scraping tools, or raw payload dumps. They should be evaluated for removal or moved to a dedicated `scripts/` or `assets/` directory if they are part of the team's shared tooling.
- **Large HAR Files:** 
  - `goqii-network.har` (~56 MB)
  - `allimages.har` (~46 MB)
  - `booking-flow.har` (~45 MB)
  - `images.har` (~4 MB)
- **Images/Screenshots:**
  - `goqiipro.goqii.com_landing_OVdxMzBGMjZnWWpqWU1URmVOazZKUT09.png`
  - `ss/` directory
- **Local Scripts:** 
  - `_get_classes.py`, `_parse_har.js`, `_parse_booking_har.py`, `analyzer.js`, `extract_api.js`, `extract.ps1`, `copy_img.js`.

### Estimated Repository Size Reduction
Removing the HAR files, logs, screenshots, and local text dumps will save approximately **150+ MB** of repository size, drastically speeding up `git clone` and `git pull` operations.

### Security Risks Identified
- **File:** `.env`
- **Risk:** Storing local `.env` files in Git exposes potential API keys, analytics IDs (CleverTap), and integration secrets (Razorpay). 
- **Action Taken:** `.env` added to `.gitignore`. An `.env.example` already exists with safe placeholders.

---

## Cleanup Commands

If the ignored files were accidentally tracked in previous commits, execute the following commands in your terminal to untrack them without deleting your local copies:

```bash
# Untrack environment files
git rm --cached .env

# Untrack massive network logs and HAR files
git rm --cached *.har
git rm --cached *_har*.txt
git rm --cached dom.html

# Untrack local parsing scripts and output txt files (Optional: If they shouldn't be versioned)
git rm --cached *.pyc
git rm -r --cached __pycache__/
git rm --cached parse_results*.txt

# Untrack random screenshot assets in root
git rm --cached *.png
git rm -r --cached ss/

# Regenerate Git index and commit the cleanup
git add .gitignore
git commit -m "chore: clean repository, remove HARs/secrets, update gitignore"
```

## Large File Analysis
The following files exceed 10MB and are highly unsuitable for Git version control:
- `goqii-network.har` (>50MB)
- `allimages.har` (>10MB)
- `booking-flow.har` (>10MB)

**Recommendation:** Do not push these files. They have been added to `.gitignore`. If they are required for team debugging, consider using Git LFS, Amazon S3, or a shared Google Drive.
