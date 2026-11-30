# 404 · Page not found

A two-page hackathon entry with a working home page and a separate custom 404 page.

- `/` → `index.html` with a real **HTTP 200**. A small cyberpunk “200 · This link works.” landing page with a route map, a two-image neon gallery, and a button to the broken route.
- `/this-does-not-exist` (and every other missing path) → `404.html` with a real **HTTP 404**. Big **404**, “Page not found.”, the joke (“Returned to sender. The sender was us. We’re very sorry.”), and two games: **Breakout** (metal ball, hit the top for the next wave, ball returns to the bottom) and **Flappy Bird** (gentle gravity, wide gaps, slower pipes). Dark cyberpunk styling, system fonts, no external assets.

## Run locally

```bash
node server.js
```

```bash
curl -I http://127.0.0.1:4173/                     # 200 OK
curl -I http://127.0.0.1:4173/this-does-not-exist  # 404 Not Found
curl -I http://127.0.0.1:4173/ghost                # 404 Not Found
```

Open <http://127.0.0.1:4173/> for the working page. Its button opens the broken page.

## Deploy on Netlify

Upload this folder as the site root (or connect the folder as a Netlify site with no build command). Netlify serves `index.html` at `/` with 200 and automatically uses `404.html` with a real 404 for missing paths. There is deliberately **no catch-all redirect**, because that would turn the working home page into a 404 too.

After deploying, the submission fields are:

- **Live Site URL:** `https://<your-site>.netlify.app/` → 200
- **Broken link:** `https://<your-site>.netlify.app/this-does-not-exist` → 404

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Working home page at `/` (HTTP 200) with a route map, neon gallery, and a link to the broken route. |
| `404.html` | Self-contained custom 404 page + two games (HTTP 404). |
| `assets/cyber-city.svg` | Original neon skyline artwork for the home-page gallery. |
| `assets/signal-tunnel.svg` | Original neon tunnel artwork for the home-page gallery. |
| `server.js` | Zero-dependency local preview: `/` is 200, `/assets/*` is 200, missing paths are 404. |
| `netlify.toml` | Netlify publish + security headers; native custom-404 handling. |
| `_redirects` | Comment-only; intentionally no catch-all redirect. |
| `_headers` | Security headers. |
| `SUBMISSION.md` | Copy-paste submission text. |

## Disclosure

Built with OpenCode using DeepSeek V4.1 Flash Free: planning, code, copy and debugging. Original SVG artwork made for this project. Reviewed by the builder. No third-party assets; system fonts only.
