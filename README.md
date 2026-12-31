# Vocabulary Atelier

A free-to-host personal vocabulary book. The frontend is hosted on GitHub Pages; image extraction is handled by a Cloudflare Worker that keeps the Gemini API key out of the public repository.

## Features
- Starts with an empty vocabulary list; no bundled starter words.
- Upload up to five textbook/worksheet photos (JPG, PNG, WebP).
- Extract words, Korean meanings, parts of speech, IPA, examples and translations.
- Review and edit the extracted list before saving.
- Flashcards, multiple-choice quiz, mistake list, favorites, progress, print and JSON backup.
- Word and progress data are stored locally in the current browser.

## Publish on GitHub Pages
1. Open repository Settings → Pages.
2. Under Build and deployment choose Deploy from a branch.
3. Select branch main and folder /(root), then Save.
4. Once GitHub shows the site as published, open https://leohuny.github.io/vocabularywithai/.

## Connect the free AI image extractor
1. Create a Gemini API key in Google AI Studio. Check that your project actually has Gemini API Free Tier access. It is not guaranteed for every account or project.
2. In Cloudflare, create a Worker on the Free plan and replace its starter code with worker.js from this repository.
3. In Worker Settings → Variables and Secrets, add a Secret named GEMINI_API_KEY and paste your key there. Never put the key in index.html or GitHub.
4. Keep the Cloudflare account on Free. Do not add billing or upgrade. This Worker calls only the fixed Gemini 3.8 Flash model and never falls back to a paid model. A 403 or 429 stops the request.
5. Copy the Worker URL (https://name.account.workers.dev). On the published site open 사진·단어 추가, enter the Worker URL and save it.
6. Upload a photo, review the extracted words and save them.

## Important
- A Gemini Free Tier key is subject to Google's project/account eligibility and changing quotas. A free key is not guaranteed to work for every account. If Google returns a free-tier restriction, stop; do not attach billing.
- Cloudflare documents 100,000 requests/day for Workers Free. Stay on Free; no automatic plan change is configured.
- Images are sent to the Worker and then to Google Gemini for analysis. Do not upload photos containing sensitive personal information.
- The browser's localStorage is device/browser-specific. Use JSON backup before changing device or browser.
