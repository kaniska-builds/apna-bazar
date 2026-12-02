# Apna Bazar

Local grocery and fashion shopping prototype for Gopal Prasad, Jaleswar, Balasore, Odisha.

## Files
- `index.html` — customer-facing shopping preview
- `manifest.json` — installable web app metadata
- `sw.js` — basic service worker caching
- `README.md` — project notes

## Important limitations
This is a front-end prototype only. Product names and prices are examples. Checkout is a demo and does not submit or save orders. It has no live database, customer accounts, admin panel, stock synchronisation, delivery tracking, or payment integration.

Do not accept real customer orders through this prototype. Those features will be connected in later development phases.

## Publish with GitHub Pages
1. Upload all files to the repository root (same level, not inside a subfolder).
2. Open repository Settings → Pages.
3. Under Build and deployment, select Deploy from a branch.
4. Choose `main` and `/ (root)`, then Save.
5. Wait for the published HTTPS URL. Open it in Android Chrome and use the browser menu → Add to Home screen / Install app.

Never put private database service-role keys or passwords in public frontend code.
