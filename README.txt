MEOW ENGLISH ACADEMY — COMPLETE WEBSITE PACKAGE

WEBSITE FILES TO UPLOAD TO YOUR GITHUB REPOSITORY ROOT:
index.html
styles.css
app.js
lesson.html
lesson-page.js
ai.html
search.html
manifest.json
sw.js

GOOGLE SEARCH:
- search.html uses Google Programmable Search Engine ID: 1462ca9a283804e34
- Google Search is independent of Gemini and does not use the Gemini API.
- Search box and results are rendered by Google's official cse.js script on the same page.

MEOW AI:
- ai.html sends chat messages to the existing Cloudflare Worker URL.
- Keep GEMINI_API_KEY as a Cloudflare Worker Secret. Never put the key in GitHub files.
- cloudflare-worker.js is included for reference/deployment only. Do not upload it as a website page.
- If Meow AI already works, do not change the Worker.

PUBLISH ON GITHUB PAGES:
1. Extract this ZIP.
2. Open your meow-english-academy repository.
3. Upload the 9 website files listed above to the repository root. Replace files with the same names.
4. Commit the changes.
5. If GitHub Pages is not enabled: Settings > Pages > Deploy from a branch > main > /(root) > Save.
6. Open the published site and press Ctrl+Shift+R for a hard refresh.

NOTE:
The files were checked locally for JavaScript syntax and ZIP integrity. Google Search rendering depends on the Google Programmable Search Engine configuration and the browser's ability to load Google's script. Live website/API testing has not been performed from this package build.
